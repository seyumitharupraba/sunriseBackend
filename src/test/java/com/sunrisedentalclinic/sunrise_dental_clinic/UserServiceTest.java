package com.sunrisedentalclinic.sunrise_dental_clinic;

import com.sunrisedentalclinic.repository.UserRepository;
import com.sunrisedentalclinic.service.UserService;
import org.junit.jupiter.api.Test;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class UserServiceTest {

    @Test
    void loginWithCorrectUsernameAndPasswordShouldReturnTrue() {

        UserRepository userRepository = mock(UserRepository.class);
        UserService userService = new UserService(userRepository);

        User user = new User();
        user.setUsername("testuser");
        user.setPassword("1234");

        when(userRepository.findByUsername("testuser"))
                .thenReturn(Optional.of(user));

        boolean result = userService.login("testuser", "1234");

        assertTrue(result);
    }

    @Test
    void loginWithWrongPasswordShouldReturnFalse() {

        UserRepository userRepository = mock(UserRepository.class);
        UserService userService = new UserService(userRepository);

        User user = new User();
        user.setUsername("testuser");
        user.setPassword("1234");

        when(userRepository.findByUsername("testuser"))
                .thenReturn(Optional.of(user));

        boolean result = userService.login("testuser", "wrongpassword");

        assertFalse(result);
    }

    @Test
    void loginWithUnknownUsernameShouldReturnFalse() {

        UserRepository userRepository = mock(UserRepository.class);
        UserService userService = new UserService(userRepository);

        when(userRepository.findByUsername("unknown"))
                .thenReturn(Optional.empty());

        boolean result = userService.login("unknown", "1234");

        assertFalse(result);
    }
}