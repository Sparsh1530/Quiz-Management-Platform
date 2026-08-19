package com.quizplatform.backend.service;

import com.quizplatform.backend.dto.OptionRequest;
import com.quizplatform.backend.dto.OptionResponse;
import com.quizplatform.backend.dto.QuestionRequest;
import com.quizplatform.backend.dto.QuestionResponse;
import com.quizplatform.backend.entity.Option;
import com.quizplatform.backend.entity.Question;
import com.quizplatform.backend.entity.Quiz;
import com.quizplatform.backend.repository.QuestionRepository;
import com.quizplatform.backend.repository.QuizRepository;
import org.springframework.stereotype.Service;
import com.quizplatform.backend.dto.StudentOptionResponse;
import com.quizplatform.backend.dto.StudentQuestionResponse;
import com.quizplatform.backend.entity.QuizStatus;

import java.util.ArrayList;
import java.util.List;

@Service
public class QuestionService {

    private final QuestionRepository questionRepository;
    private final QuizRepository quizRepository;

    public QuestionService(
            QuestionRepository questionRepository,
            QuizRepository quizRepository
    ) {
        this.questionRepository = questionRepository;
        this.quizRepository = quizRepository;
    }

    public QuestionResponse createQuestion(
            Long quizId,
            QuestionRequest request
    ) {
        Quiz quiz = quizRepository.findById(quizId)
                .orElseThrow(() ->
                        new RuntimeException("Quiz not found")
                );

        long correctCount = request.getOptions()
        .stream()
        .filter(option -> option != null && option.isCorrect())
        .count();

        if (correctCount != 1) {
            throw new RuntimeException(
                    "Exactly one option must be marked as correct"
            );
        }

        Question question = new Question();
        question.setQuiz(quiz);
        question.setQuestionText(request.getQuestionText());
        question.setMarks(request.getMarks());
        question.setExplanation(request.getExplanation());
        question.setDifficulty(request.getDifficulty());

        List<Option> options = new ArrayList<>();

        for (OptionRequest optionRequest : request.getOptions()) {
            Option option = new Option();

            option.setQuestion(question);
            option.setOptionText(optionRequest.getOptionText());
            option.setCorrect(optionRequest.isCorrect());

            options.add(option);
        }

        question.setOptions(options);

        Question savedQuestion =
                questionRepository.save(question);

        return mapToResponse(savedQuestion);
    }

    public List<QuestionResponse> getQuestionsByQuiz(Long quizId) {

        if (!quizRepository.existsById(quizId)) {
            throw new RuntimeException("Quiz not found");
        }

        return questionRepository.findByQuizId(quizId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public QuestionResponse updateQuestion(
            Long id,
            QuestionRequest request
    ) {
        Question question = questionRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Question not found")
                );

        long correctCount = request.getOptions()
        .stream()
        .filter(option -> option != null && option.isCorrect())
        .count();

        if (correctCount != 1) {
            throw new RuntimeException(
                    "Exactly one option must be marked as correct"
            );
        }

        question.setQuestionText(request.getQuestionText());
        question.setMarks(request.getMarks());
        question.setExplanation(request.getExplanation());
        question.setDifficulty(request.getDifficulty());

        question.getOptions().clear();

        for (OptionRequest optionRequest : request.getOptions()) {
            Option option = new Option();

            option.setQuestion(question);
            option.setOptionText(optionRequest.getOptionText());
            option.setCorrect(optionRequest.isCorrect());

            question.getOptions().add(option);
        }

        Question updatedQuestion =
                questionRepository.save(question);

        return mapToResponse(updatedQuestion);
    }

    public void deleteQuestion(Long id) {

        Question question = questionRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Question not found")
                );

        questionRepository.delete(question);
    }

    private QuestionResponse mapToResponse(Question question) {

        List<OptionResponse> optionResponses =
                question.getOptions()
                        .stream()
                        .map(option ->
                                new OptionResponse(
                                        option.getId(),
                                        option.getOptionText(),
                                        option.isCorrect()
                                )
                        )
                        .toList();

        return new QuestionResponse(
                question.getId(),
                question.getQuiz().getId(),
                question.getQuestionText(),
                question.getMarks(),
                question.getExplanation(),
                question.getDifficulty(),
                question.getCreatedAt(),
                optionResponses
        );
    }
    public List<StudentQuestionResponse> getStudentQuestions(Long quizId) {

    Quiz quiz = quizRepository.findById(quizId)
            .orElseThrow(() ->
                    new RuntimeException("Quiz not found")
            );

    if (quiz.getStatus() != QuizStatus.PUBLISHED) {
        throw new RuntimeException(
                "This quiz is not available for students"
        );
    }

    return questionRepository.findByQuizId(quizId)
            .stream()
            .map(question -> {

                List<StudentOptionResponse> options =
                        question.getOptions()
                                .stream()
                                .map(option ->
                                        new StudentOptionResponse(
                                                option.getId(),
                                                option.getOptionText()
                                        )
                                )
                                .toList();

                return new StudentQuestionResponse(
                        question.getId(),
                        question.getQuestionText(),
                        question.getMarks(),
                        options
                );
            })
            .toList();
}
}