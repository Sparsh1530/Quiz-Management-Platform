package com.quizplatform.backend.service;

import com.quizplatform.backend.dto.AdminDashboardResponse;
import com.quizplatform.backend.dto.AnswerReviewResponse;
import com.quizplatform.backend.dto.AttemptHistoryResponse;
import com.quizplatform.backend.dto.LeaderboardEntryResponse;
import com.quizplatform.backend.dto.QuizResultResponse;
import com.quizplatform.backend.dto.StartAttemptResponse;
import com.quizplatform.backend.dto.StudentDashboardResponse;
import com.quizplatform.backend.dto.SubmitAnswerRequest;
import com.quizplatform.backend.dto.SubmitQuizRequest;
import com.quizplatform.backend.dto.AdminAttemptResponse;

import com.quizplatform.backend.entity.AttemptStatus;
import com.quizplatform.backend.entity.Option;
import com.quizplatform.backend.entity.Question;
import com.quizplatform.backend.entity.Quiz;
import com.quizplatform.backend.entity.QuizAttempt;
import com.quizplatform.backend.entity.QuizStatus;
import com.quizplatform.backend.entity.Role;
import com.quizplatform.backend.entity.StudentAnswer;
import com.quizplatform.backend.entity.User;

import com.quizplatform.backend.repository.OptionRepository;
import com.quizplatform.backend.repository.QuestionRepository;
import com.quizplatform.backend.repository.QuizAttemptRepository;
import com.quizplatform.backend.repository.QuizRepository;
import com.quizplatform.backend.repository.StudentAnswerRepository;
import com.quizplatform.backend.repository.UserRepository;

import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class QuizAttemptService {

    private final QuizAttemptRepository quizAttemptRepository;
    private final QuizRepository quizRepository;
    private final UserRepository userRepository;
    private final QuestionRepository questionRepository;
    private final OptionRepository optionRepository;
    private final StudentAnswerRepository studentAnswerRepository;

    public QuizAttemptService(
            QuizAttemptRepository quizAttemptRepository,
            QuizRepository quizRepository,
            UserRepository userRepository,
            QuestionRepository questionRepository,
            OptionRepository optionRepository,
            StudentAnswerRepository studentAnswerRepository) {
        this.quizAttemptRepository = quizAttemptRepository;
        this.quizRepository = quizRepository;
        this.userRepository = userRepository;
        this.questionRepository = questionRepository;
        this.optionRepository = optionRepository;
        this.studentAnswerRepository = studentAnswerRepository;
    }

    // =========================================================
    // START QUIZ ATTEMPT
    // =========================================================

    public StartAttemptResponse startAttempt(
            Long quizId,
            String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Quiz quiz = quizRepository.findById(quizId)
                .orElseThrow(() -> new RuntimeException("Quiz not found"));

        if (quiz.getStatus() != QuizStatus.PUBLISHED) {
            throw new RuntimeException(
                    "This quiz is not available");
        }

        QuizAttempt existingAttempt = quizAttemptRepository
                .findByUserIdAndQuizIdAndStatus(
                        user.getId(),
                        quizId,
                        AttemptStatus.IN_PROGRESS)
                .orElse(null);

        if (existingAttempt != null) {

            LocalDateTime expiresAt = existingAttempt
                    .getStartedAt()
                    .plusMinutes(
                            quiz.getDuration());

            if (LocalDateTime.now().isBefore(expiresAt)) {

                return new StartAttemptResponse(
                        existingAttempt.getId(),
                        quiz.getId(),
                        quiz.getTitle(),
                        quiz.getDuration(),
                        existingAttempt.getStartedAt(),
                        expiresAt);

            } else {

                existingAttempt.setStatus(
                        AttemptStatus.EXPIRED);

                quizAttemptRepository.save(
                        existingAttempt);
            }
        }

        long attemptCount = quizAttemptRepository
                .countByUserIdAndQuizId(
                        user.getId(),
                        quizId);

        if (attemptCount >= quiz.getMaxAttempts()) {
            throw new RuntimeException(
                    "Maximum attempts reached for this quiz");
        }

        QuizAttempt attempt = new QuizAttempt();

        attempt.setQuiz(quiz);
        attempt.setUser(user);
        attempt.setStatus(
                AttemptStatus.IN_PROGRESS);
        attempt.setStartedAt(
                LocalDateTime.now());

        QuizAttempt savedAttempt = quizAttemptRepository.save(attempt);

        LocalDateTime expiresAt = savedAttempt
                .getStartedAt()
                .plusMinutes(
                        quiz.getDuration());

        return new StartAttemptResponse(
                savedAttempt.getId(),
                quiz.getId(),
                quiz.getTitle(),
                quiz.getDuration(),
                savedAttempt.getStartedAt(),
                expiresAt);
    }

    // =========================================================
    // SUBMIT QUIZ ATTEMPT
    // =========================================================

    public QuizResultResponse submitAttempt(
            Long attemptId,
            String email,
            SubmitQuizRequest request) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        QuizAttempt attempt = quizAttemptRepository
                .findByIdAndUserId(
                        attemptId,
                        user.getId())
                .orElseThrow(() -> new RuntimeException(
                        "Attempt not found"));

        if (attempt.getStatus() != AttemptStatus.IN_PROGRESS) {

            throw new RuntimeException(
                    "Quiz attempt has already been submitted");
        }

        Quiz quiz = attempt.getQuiz();

        LocalDateTime expiryTime = attempt
                .getStartedAt()
                .plusMinutes(
                        quiz.getDuration());

        if (LocalDateTime.now().isAfter(expiryTime)) {

            attempt.setStatus(
                    AttemptStatus.EXPIRED);

            quizAttemptRepository.save(attempt);

            throw new RuntimeException(
                    "Quiz time has expired");
        }

        List<Question> questions = questionRepository.findByQuizId(
                quiz.getId());

        int correctAnswers = 0;
        int incorrectAnswers = 0;
        int unanswered = 0;

        double obtainedMarks = 0;
        double totalMarks = 0;

        for (Question question : questions) {

            totalMarks += question.getMarks();

            SubmitAnswerRequest submittedAnswer = request.getAnswers()
                    .stream()
                    .filter(answer -> answer != null
                            && answer.getQuestionId() != null
                            && answer
                                    .getQuestionId()
                                    .equals(
                                            question.getId()))
                    .findFirst()
                    .orElse(null);

            StudentAnswer studentAnswer = new StudentAnswer();

            studentAnswer.setAttempt(attempt);
            studentAnswer.setQuestion(question);

            if (submittedAnswer == null
                    || submittedAnswer
                            .getSelectedOptionId() == null) {

                unanswered++;

                studentAnswer.setSelectedOption(null);
                studentAnswer.setCorrect(false);

            } else {

                Option selectedOption = optionRepository
                        .findById(
                                submittedAnswer
                                        .getSelectedOptionId())
                        .orElseThrow(() -> new RuntimeException(
                                "Selected option not found"));

                if (!selectedOption
                        .getQuestion()
                        .getId()
                        .equals(
                                question.getId())) {

                    throw new RuntimeException(
                            "Invalid option selected for question");
                }

                studentAnswer.setSelectedOption(
                        selectedOption);

                if (selectedOption.isCorrect()) {

                    correctAnswers++;

                    obtainedMarks += question.getMarks();

                    studentAnswer.setCorrect(true);

                } else {

                    incorrectAnswers++;

                    studentAnswer.setCorrect(false);
                }
            }

            studentAnswerRepository.save(
                    studentAnswer);
        }

        double percentage = totalMarks == 0
                ? 0
                : (obtainedMarks / totalMarks) * 100;

        boolean passed = percentage >= quiz.getPassingScore();

        LocalDateTime submittedAt = LocalDateTime.now();

        long timeTakenSeconds = Duration.between(
                attempt.getStartedAt(),
                submittedAt).getSeconds();

        attempt.setScore(
                obtainedMarks);

        attempt.setPercentage(
                percentage);

        attempt.setPassed(
                passed);

        attempt.setSubmittedAt(
                submittedAt);

        attempt.setStatus(
                AttemptStatus.SUBMITTED);

        quizAttemptRepository.save(
                attempt);

        return new QuizResultResponse(
                attempt.getId(),
                questions.size(),
                correctAnswers,
                incorrectAnswers,
                unanswered,
                obtainedMarks,
                percentage,
                passed,
                timeTakenSeconds);
    }

    // =========================================================
    // GET RESULT
    // =========================================================

    public QuizResultResponse getAttemptResult(
            Long attemptId,
            String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        QuizAttempt attempt = quizAttemptRepository
                .findByIdAndUserId(
                        attemptId,
                        user.getId())
                .orElseThrow(() -> new RuntimeException(
                        "Attempt not found"));

        if (attempt.getStatus() != AttemptStatus.SUBMITTED) {

            throw new RuntimeException(
                    "Result is not available for this attempt");
        }

        List<StudentAnswer> answers = studentAnswerRepository
                .findByAttemptId(
                        attemptId);

        int totalQuestions = answers.size();

        int correctAnswers = (int) answers.stream()
                .filter(answer -> answer != null
                        && answer.isCorrect())
                .count();

        int unanswered = (int) answers.stream()
                .filter(answer -> answer != null
                        && answer.getSelectedOption() == null)
                .count();

        int incorrectAnswers = totalQuestions
                - correctAnswers
                - unanswered;

        long timeTakenSeconds = Duration.between(
                attempt.getStartedAt(),
                attempt.getSubmittedAt()).getSeconds();

        return new QuizResultResponse(
                attempt.getId(),
                totalQuestions,
                correctAnswers,
                incorrectAnswers,
                unanswered,
                attempt.getScore(),
                attempt.getPercentage(),
                Boolean.TRUE.equals(
                        attempt.getPassed()),
                timeTakenSeconds);
    }

    // =========================================================
    // STUDENT ATTEMPT HISTORY
    // =========================================================

    public List<AttemptHistoryResponse> getStudentAttempts(
            String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return quizAttemptRepository
                .findByUserId(
                        user.getId())
                .stream()
                .map(attempt -> new AttemptHistoryResponse(
                        attempt.getId(),
                        attempt.getQuiz().getId(),
                        attempt.getQuiz().getTitle(),
                        attempt.getStatus(),
                        attempt.getScore(),
                        attempt.getPercentage(),
                        attempt.getPassed(),
                        attempt.getStartedAt(),
                        attempt.getSubmittedAt()))
                .toList();
    }

    // =========================================================
    // ANSWER REVIEW
    // =========================================================

    public List<AnswerReviewResponse> getAttemptReview(
            Long attemptId,
            String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        QuizAttempt attempt = quizAttemptRepository
                .findByIdAndUserId(
                        attemptId,
                        user.getId())
                .orElseThrow(() -> new RuntimeException(
                        "Attempt not found"));

        if (attempt.getStatus() != AttemptStatus.SUBMITTED) {

            throw new RuntimeException(
                    "Answer review is available only after submission");
        }

        List<StudentAnswer> answers = studentAnswerRepository
                .findByAttemptId(
                        attemptId);

        return answers.stream()
                .filter(answer -> answer != null)
                .map(answer -> {

                    Question question = answer.getQuestion();

                    Option selectedOption = answer.getSelectedOption();

                    Option correctOption = question.getOptions()
                            .stream()
                            .filter(option -> option != null
                                    && option.isCorrect())
                            .findFirst()
                            .orElse(null);

                    return new AnswerReviewResponse(
                            question.getId(),
                            question.getQuestionText(),

                            selectedOption != null
                                    ? selectedOption.getId()
                                    : null,

                            selectedOption != null
                                    ? selectedOption.getOptionText()
                                    : "Not Answered",

                            correctOption != null
                                    ? correctOption.getId()
                                    : null,

                            correctOption != null
                                    ? correctOption.getOptionText()
                                    : "Not Available",

                            answer.isCorrect(),

                            question.getExplanation());
                })
                .toList();
    }

    // =========================================================
    // STUDENT DASHBOARD
    // =========================================================

    public StudentDashboardResponse getStudentDashboard(
            String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<QuizAttempt> attempts = quizAttemptRepository
                .findByUserId(
                        user.getId());

        long totalAttempts = attempts.size();

        List<QuizAttempt> completedAttempts = attempts.stream()
                .filter(attempt -> attempt != null
                        && attempt.getStatus() == AttemptStatus.SUBMITTED)
                .toList();

        long completedCount = completedAttempts.size();

        long passedAttempts = completedAttempts.stream()
                .filter(attempt -> Boolean.TRUE.equals(
                        attempt.getPassed()))
                .count();

        long failedAttempts = completedCount
                - passedAttempts;

        double averagePercentage = completedAttempts.stream()
                .filter(attempt -> attempt.getPercentage() != null)
                .mapToDouble(attempt -> attempt.getPercentage())
                .average()
                .orElse(0.0);

        double highestScore = completedAttempts.stream()
                .filter(attempt -> attempt.getPercentage() != null)
                .mapToDouble(attempt -> attempt.getPercentage())
                .max()
                .orElse(0.0);

        long totalQuestionsAnswered = completedAttempts.stream()
                .mapToLong(attempt -> studentAnswerRepository
                        .findByAttemptId(
                                attempt.getId())
                        .stream()
                        .filter(answer -> answer != null
                                && answer
                                        .getSelectedOption() != null)
                        .count())
                .sum();

        List<AttemptHistoryResponse> recentAttempts = completedAttempts.stream()
                .filter(attempt -> attempt.getStartedAt() != null)
                .sorted((a, b) -> b.getStartedAt()
                        .compareTo(
                                a.getStartedAt()))
                .limit(5)
                .map(attempt -> new AttemptHistoryResponse(
                        attempt.getId(),
                        attempt.getQuiz().getId(),
                        attempt.getQuiz().getTitle(),
                        attempt.getStatus(),
                        attempt.getScore(),
                        attempt.getPercentage(),
                        attempt.getPassed(),
                        attempt.getStartedAt(),
                        attempt.getSubmittedAt()))
                .toList();

        return new StudentDashboardResponse(
                totalAttempts,
                completedCount,
                passedAttempts,
                failedAttempts,
                averagePercentage,
                highestScore,
                totalQuestionsAnswered,
                recentAttempts);
    }

    // =========================================================
    // ADMIN DASHBOARD
    // =========================================================

    public AdminDashboardResponse getAdminDashboard() {

        long totalUsers = userRepository.findAll()
                .stream()
                .filter(user -> user != null
                        && user.getRole() == Role.STUDENT)
                .count();

        List<Quiz> quizzes = quizRepository.findAll();

        long totalQuizzes = quizzes.size();

        long publishedQuizzes = quizzes.stream()
                .filter(quiz -> quiz != null
                        && quiz.getStatus() == QuizStatus.PUBLISHED)
                .count();

        long draftQuizzes = quizzes.stream()
                .filter(quiz -> quiz != null
                        && quiz.getStatus() == QuizStatus.DRAFT)
                .count();

        long totalQuestions = questionRepository.count();

        List<QuizAttempt> attempts = quizAttemptRepository.findAll();

        long totalAttempts = attempts.size();

        List<QuizAttempt> completed = attempts.stream()
                .filter(attempt -> attempt != null
                        && attempt.getStatus() == AttemptStatus.SUBMITTED)
                .toList();

        long completedAttempts = completed.size();

        long passedAttempts = completed.stream()
                .filter(attempt -> Boolean.TRUE.equals(
                        attempt.getPassed()))
                .count();

        long failedAttempts = completedAttempts
                - passedAttempts;

        double averageScore = completed.stream()
                .filter(attempt -> attempt.getPercentage() != null)
                .mapToDouble(attempt -> attempt.getPercentage())
                .average()
                .orElse(0.0);

        return new AdminDashboardResponse(
                totalUsers,
                totalQuizzes,
                publishedQuizzes,
                draftQuizzes,
                totalQuestions,
                totalAttempts,
                completedAttempts,
                passedAttempts,
                failedAttempts,
                averageScore);
    }

    // =========================================================
    // LEADERBOARD
    // =========================================================

    public List<LeaderboardEntryResponse> getLeaderboard() {

        List<QuizAttempt> completedAttempts = quizAttemptRepository
                .findAll()
                .stream()
                .filter(attempt -> attempt != null
                        && attempt.getStatus() == AttemptStatus.SUBMITTED
                        && attempt.getPercentage() != null)
                .toList();

        return completedAttempts
                .stream()
                .collect(
                        java.util.stream.Collectors
                                .groupingBy(
                                        attempt -> attempt.getUser()))
                .entrySet()
                .stream()
                .map(entry -> {

                    User user = entry.getKey();

                    List<QuizAttempt> attempts = entry.getValue();

                    double average = attempts.stream()
                            .filter(attempt -> attempt != null
                                    && attempt.getPercentage() != null)
                            .mapToDouble(attempt -> attempt.getPercentage())
                            .average()
                            .orElse(0.0);

                    return new LeaderboardEntryResponse(
                            user.getId(),
                            user.getName(),
                            average,
                            attempts.size());
                })
                .sorted((a, b) -> Double.compare(
                        b.getAveragePercentage(),
                        a.getAveragePercentage()))
                .toList();
    }
    public List<AdminAttemptResponse> getAllAttemptsForAdmin() {

    return quizAttemptRepository
            .findAll()
            .stream()
            .map(attempt ->
                    new AdminAttemptResponse(
                            attempt.getId(),
                            attempt.getUser().getId(),
                            attempt.getUser().getName(),
                            attempt.getUser().getEmail(),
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

public AdminAttemptResponse getAttemptForAdmin(Long attemptId) {

    QuizAttempt attempt =
            quizAttemptRepository.findById(attemptId)
                    .orElseThrow(() ->
                            new RuntimeException("Attempt not found")
                    );

    return new AdminAttemptResponse(
            attempt.getId(),
            attempt.getUser().getId(),
            attempt.getUser().getName(),
            attempt.getUser().getEmail(),
            attempt.getQuiz().getId(),
            attempt.getQuiz().getTitle(),
            attempt.getStatus(),
            attempt.getScore(),
            attempt.getPercentage(),
            attempt.getPassed(),
            attempt.getStartedAt(),
            attempt.getSubmittedAt()
    );
}
}