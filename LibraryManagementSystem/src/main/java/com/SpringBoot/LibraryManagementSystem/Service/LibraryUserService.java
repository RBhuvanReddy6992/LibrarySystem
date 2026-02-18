package com.SpringBoot.LibraryManagementSystem.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.SpringBoot.LibraryManagementSystem.Model.User;
import com.SpringBoot.LibraryManagementSystem.Repository.Library;
import com.SpringBoot.LibraryManagementSystem.Repository.UserRepository;

@Service
public class LibraryUserService implements UserDetailsService {
    
	@Autowired
    UserRepository u;

    public LibraryUserService(UserRepository u) {
        this.u = u;
    }

    @Override
    public UserDetails loadUserByUsername(String login) throws UsernameNotFoundException {
        User user = u.findByUsername(login) 
                   .or(() -> u.findByEmail(login)) 
                   .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        return org.springframework.security.core.userdetails.User
                .withUsername(user.getUsername())
                .password(user.getPassword())
                .roles(user.getRole())
                .build();
    }

}
