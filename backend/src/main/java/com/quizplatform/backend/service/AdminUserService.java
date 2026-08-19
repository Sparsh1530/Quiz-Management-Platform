package com.quizplatform.backend.service;

import com.quizplatform.backend.dto.AdminUserResponse;
import com.quizplatform.backend.dto.AdminUserUpdateRequest;
import com.quizplatform.backend.dto.AttemptHistoryResponse;
import com.quizplatform.backend.entity.AttemptStatus;
import com.quizplatform.backend.entity.QuizAttempt;
import com.quizplatform.backend.entity.Role;
import com.quizplatform.backend.entity.User;
import com.quizplatform.backend.repository.QuizAttemptRepository;
import com.quizplatform.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AdminUserService {

    private final UserRepository userRepository;
    private final QuizAttemptRepository quizAttemptRepository;

    public AdminUserService(
            UserRepository userRepository,
            QuizAttemptRepository quizAttemptRepository
    ) {
        this.userRepository = userRepository;
        this.quizAttemptRepository = quizAttemptRepository;
    }

    public List<AdminUserResponse> getStudents(String search) {

        return userRepository.findAll()
                .stream()
                .filter(user -> user.getRole() == Role.STUDENT)
                .filter(user -> {
                    if (search == null || search.isBlank()) {
                        return true;
                    }

                    String keyword = search.toLowerCase();

                    return user.getName().toLowerCase().contains(keyword)
                            || user.getEmail().toLowerCase().contains(keyword);
                })
                .map(this::mapToResponse)
                .toList();
    }

    public AdminUserResponse getStudentById(Long id) {

        User user = getStudentEntity(id);

        return mapToResponse(user);
    }

    public AdminUserResponse updateStudent(
            Long id,
            AdminUserUpdateRequest request
    ) {

        User user = getStudentEntity(id);

        if (!user.getEmail().equalsIgnoreCase(request.getEmail())
                && userRepository.existsByEmail(request.getEmail())) {

            throw new RuntimeException(
                    "Email is already registered"
            );
        }

        user.setName(request.getName());
        user.setEmail(request.getEmail());

        return mapToResponse(
                userRepository.save(user)
        );
    }

    public AdminUserResponse updateStatus(
            Long id,
            boolean active
    ) {

        User user = getStudentEntity(id);

        user.setActive(active);

        return mapToResponse(
                userRepository.save(user)
        );
    }

    public void deleteStudent(Long id) {

        User user = getStudentEntity(id);

        userRepository.delete(user);
    }

    public List<AttemptHistoryResponse> getStudentAttempts(
            Long studentId
    ) {

        User user = getStudentEntity(studentId);

        return quizAttemptRepository
                .findByUserId(user.getId())
                .stream()
                .map(attempt ->
                        new AttemptHistoryResponse(
                                attempt.getId(),
                                attempt.getQuiz().getId(),
                                attempt.getQuiz().getTitle(),
                                attempt.getStatus(),
                                attempt.getScore(),
                                attempt.getPercentage(),
                                attempt.getPassed(),
                                attempt.getStartedAt(),
                                attempt.getSubmittedAt()
                        )
                )
                .toList();
    }

    private User getStudentEntity(Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Student not found")
                );

        if (user.getRole() != Role.STUDENT) {
            throw new RuntimeException(
                    "User is not a student"
            );
        }

        return user;
    }

    private AdminUserResponse mapToResponse(User user) {

        List<QuizAttempt> completedAttempts =
                quizAttemptRepository
                        .findByUserId(user.getId())
                        .stream()
                        .filter(attempt ->
                                attempt != null
                                && attempt.getStatus()
                                == AttemptStatus.SUBMITTED
                        )
                        .toList();

        long quizzesAttempted =
                completedAttempts.size();

        double averageScore =
                completedAttempts.stream()
                        .filter(attempt ->
                                attempt.getPercentage() != null
                        )
                        .mapToDouble(attempt ->
                                attempt.getPercentage()
                        )
                        .average()
                        .orElse(0.0);

        double highestScore =
                completedAttempts.stream()
                        .filter(attempt ->
                                attempt.getPercentage() != null
                        )
                        .mapToDouble(attempt ->
                                attempt.getPercentage()
                        )
                        .max()
                        .orElse(0.0);

        return new AdminUserResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                Boolean.TRUE.equals(user.getActive()),
                user.getCreatedAt(),
                quizzesAttempted,
                averageScore,
                highestScore
        );
    }
}