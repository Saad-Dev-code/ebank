package com.ebank.ebank.service.impl;


import com.ebank.ebank.service.EmailService;
import lombok.RequiredArgsConstructor;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EmailServiceImpl implements EmailService {

    private final JavaMailSender mailSender;

    @Override
    public void sendCredentials(String to, String username, String password) {

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(to);
        message.setSubject("Accès eBank");
        message.setText(
                "Votre compte a été créé.\n\n" +
                        "Login : " + username + "\n" +
                        "Mot de passe : " + password
        );

        mailSender.send(message);
    }
}

