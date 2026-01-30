package com.ebank.ebank.service;


public interface EmailService {

    void sendCredentials(String to, String username, String password);
}

