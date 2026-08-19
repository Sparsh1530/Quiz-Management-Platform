package com.quizplatform.backend.service;

import com.quizplatform.backend.dto.RegisterRequest;
import com.quizplatform.backend.entity.PasswordResetToken;
import com.quizplatform.backend.entity.Role;
import com.quizplatform.backend.entity.User;
import com.quizplatform.backend.repository.PasswordResetTokenRepository;
import com.quizplatform.backend.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final PasswordResetTokenRepository passwordResetTokenRepository;

    public UserService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            PasswordResetTokenRepository passwordResetTokenRepository
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.passwordResetTokenRepository = passwordResetTokenRepository;
    }

    public User registerStudent(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email is already registered");
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.STUDENT)
                .active(true)
                .build();

        return userRepository.save(user);
    }

    public User login(String email, String password) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("Invalid email or password")
                );

        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        if (!user.getActive()) {
            throw new RuntimeException("Your account is deactivated");
        }

        return user;
    }

    public String createPasswordResetToken(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found")
                );

        passwordResetTokenRepository.deleteByUserId(user.getId());

        String token = UUID.randomUUID().toString();

        PasswordResetToken resetToken = new PasswordResetToken(
                token,
                user,
                LocalDateTime.now().plusMinutes(15)
        );

        passwordResetTokenRepository.save(resetToken);

        return token;
    }
    public void resetPassword(String token, String newPassword) {

    PasswordResetToken resetToken =
            passwordResetTokenRepository.findByToken(token)
                    .orElseThrow(() ->
                            new RuntimeException("Invalid reset token")
                    );

    if (resetToken.getExpiryTime().isBefore(LocalDateTime.now())) {
        passwordResetTokenRepository.delete(resetToken);
        throw new RuntimeException("Reset token has expired");
    }

    User user = resetToken.getUser();

    user.setPassword(passwordEncoder.encode(newPassword));
    userRepository.save(user);

    passwordResetTokenRepository.delete(resetToken);
}
}