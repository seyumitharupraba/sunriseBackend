package com.sunrisedentalclinic.service;

import com.sunrisedentalclinic.sunrise_dental_clinic.User;
import com.sunrisedentalclinic.repository.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public boolean login(String username, String password) {
        return userRepository.findByUsername(username)
                .map(user -> user.getPassword().equals(password))
                .orElse(false);
    }

    public User saveUser(User user) {
        return userRepository.save(user);
    }
}
