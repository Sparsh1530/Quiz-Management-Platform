package com.quizplatform.backend.service;

import com.quizplatform.backend.dto.QuizRequest;
import com.quizplatform.backend.dto.QuizResponse;
import com.quizplatform.backend.entity.Category;
import com.quizplatform.backend.entity.Difficulty;
import com.quizplatform.backend.entity.Quiz;
import com.quizplatform.backend.entity.QuizStatus;
import com.quizplatform.backend.repository.CategoryRepository;
import com.quizplatform.backend.repository.QuizRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class QuizService {

    private final QuizRepository quizRepository;
    private final CategoryRepository categoryRepository;

    public QuizService(
            QuizRepository quizRepository,
            CategoryRepository categoryRepository
    ) {
        this.quizRepository = quizRepository;
        this.categoryRepository = categoryRepository;
    }

    public QuizResponse createQuiz(QuizRequest request) {

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() ->
                        new RuntimeException("Category not found")
                );

        if (!category.isActive()) {
            throw new RuntimeException(
                    "Cannot create quiz under an inactive category"
            );
        }

        Quiz quiz = new Quiz();

        quiz.setTitle(request.getTitle());
        quiz.setDescription(request.getDescription());
        quiz.setCategory(category);
        quiz.setDifficulty(request.getDifficulty());
        quiz.setDuration(request.getDuration());
        quiz.setPassingScore(request.getPassingScore());
        quiz.setMaxAttempts(request.getMaxAttempts());

        quiz.setStatus(QuizStatus.DRAFT);

        Quiz savedQuiz = quizRepository.save(quiz);

        return mapToResponse(savedQuiz);
    }

    public List<QuizResponse> getAllQuizzes() {

        return quizRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public QuizResponse getQuizById(Long id) {

        Quiz quiz = quizRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Quiz not found")
                );

        return mapToResponse(quiz);
    }

    private QuizResponse mapToResponse(Quiz quiz) {

        return new QuizResponse(
                quiz.getId(),
                quiz.getTitle(),
                quiz.getDescription(),
                quiz.getCategory().getId(),
                quiz.getCategory().getName(),
                quiz.getDifficulty(),
                quiz.getDuration(),
                quiz.getPassingScore(),
                quiz.getMaxAttempts(),
                quiz.getStatus(),
                quiz.getCreatedAt(),
                quiz.getUpdatedAt()
        );
    }
    public QuizResponse updateQuiz(Long id, QuizRequest request) {

    Quiz quiz = quizRepository.findById(id)
            .orElseThrow(() ->
                    new RuntimeException("Quiz not found")
            );

    Category category = categoryRepository.findById(request.getCategoryId())
            .orElseThrow(() ->
                    new RuntimeException("Category not found")
            );

    if (!category.isActive()) {
        throw new RuntimeException(
                "Cannot assign quiz to an inactive category"
        );
    }

    quiz.setTitle(request.getTitle());
    quiz.setDescription(request.getDescription());
    quiz.setCategory(category);
    quiz.setDifficulty(request.getDifficulty());
    quiz.setDuration(request.getDuration());
    quiz.setPassingScore(request.getPassingScore());
    quiz.setMaxAttempts(request.getMaxAttempts());

    Quiz updatedQuiz = quizRepository.save(quiz);

    return mapToResponse(updatedQuiz);
}

public void deleteQuiz(Long id) {

    Quiz quiz = quizRepository.findById(id)
            .orElseThrow(() ->
                    new RuntimeException("Quiz not found")
            );

    quizRepository.delete(quiz);
}

public QuizResponse updateQuizStatus(Long id, QuizStatus status) {

    Quiz quiz = quizRepository.findById(id)
            .orElseThrow(() ->
                    new RuntimeException("Quiz not found")
            );

    quiz.setStatus(status);

    Quiz updatedQuiz = quizRepository.save(quiz);

    return mapToResponse(updatedQuiz);
}

public List<QuizResponse> getPublishedQuizzes() {

    return quizRepository.findByStatus(QuizStatus.PUBLISHED)
            .stream()
            .map(this::mapToResponse)
            .toList();
}
public List<QuizResponse> searchPublishedQuizzes(
        String search,
        Long categoryId,
        Difficulty difficulty
) {

    List<Quiz> quizzes =
            quizRepository.findByStatus(QuizStatus.PUBLISHED);

    return quizzes.stream()
            .filter(quiz ->
                    search == null
                    || search.isBlank()
                    || quiz.getTitle()
                    .toLowerCase()
                    .contains(search.toLowerCase())
            )
            .filter(quiz ->
                    categoryId == null
                    || quiz.getCategory()
                    .getId()
                    .equals(categoryId)
            )
            .filter(quiz ->
                    difficulty == null
                    || quiz.getDifficulty() == difficulty
            )
            .map(this::mapToResponse)
            .toList();
}
}