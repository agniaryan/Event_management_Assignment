package com.eventmgmt.system.service;

import org.springframework.stereotype.Service;
import com.eventmgmt.system.model.User;
import com.eventmgmt.system.repository.UserRepository;

@Service
public class UserService {

	private final UserRepository userRepository;

	public UserService(UserRepository userRepository) {
		this.userRepository = userRepository;
	}

	public User register(User user) {

		if(userRepository.findByEmail(user.getEmail()).isPresent()) {
			throw new RuntimeException("Email already exists");
		}

		user.setRole("USER");
		return userRepository.save(user);
	}

	public User login(String email, String password) {

		User user = userRepository.findByEmail(email)
				.orElseThrow(() -> new RuntimeException("User not found"));

		if(!user.getPassword().equals(password)) {
			throw new RuntimeException("Invalid credentials");
		}

		return user;
	}
}
