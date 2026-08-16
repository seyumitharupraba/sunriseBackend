package com.sunrisedentalclinic.controller;

import com.sunrisedentalclinic.sunrise_dental_clinic.User;
import com.sunrisedentalclinic.service.UserService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public User register(@RequestBody User user) {
        return userService.saveUser(user);
    }

    @PostMapping("/login")
    public String login(@RequestBody User user) {

        boolean success = userService.login(
                user.getUsername(),
                user.getPassword()
        );

        if (success) {
            return "Login successful";
        }

        return "Invalid username or password";
    }
}
