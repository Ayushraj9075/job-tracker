package com.ayush.jobtracker.controller;

import com.ayush.jobtracker.dto.JobApplicationRequest;
import com.ayush.jobtracker.model.ApplicationStatus;
import com.ayush.jobtracker.model.JobApplication;
import com.ayush.jobtracker.model.User;
import com.ayush.jobtracker.repository.JobApplicationRepository;
import com.ayush.jobtracker.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/jobs")
public class JobApplicationController {

    private final JobApplicationRepository jobRepository;
    private final UserRepository userRepository;

    public JobApplicationController(JobApplicationRepository jobRepository, UserRepository userRepository) {
        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
    }

    private User getCurrentUser(Authentication authentication) {
        return userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @GetMapping
    public ResponseEntity<List<JobApplication>> getAllJobs(Authentication authentication) {
        User user = getCurrentUser(authentication);
        return ResponseEntity.ok(jobRepository.findByUserId(user.getId()));
    }

    @PostMapping
    public ResponseEntity<JobApplication> createJob(@RequestBody JobApplicationRequest request,
                                                    Authentication authentication) {
        User user = getCurrentUser(authentication);

        JobApplication job = new JobApplication();
        job.setCompanyName(request.getCompanyName());
        job.setRoleTitle(request.getRoleTitle());
        job.setStatus(request.getStatus() != null ? request.getStatus() : ApplicationStatus.APPLIED);
        job.setJobUrl(request.getJobUrl());
        job.setLocation(request.getLocation());
        job.setSalaryRange(request.getSalaryRange());
        job.setAppliedDate(request.getAppliedDate() != null ? request.getAppliedDate() : LocalDate.now());
        job.setNotes(request.getNotes());
        job.setUser(user);

        return ResponseEntity.ok(jobRepository.save(job));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateJob(@PathVariable Long id,
                                       @RequestBody JobApplicationRequest request,
                                       Authentication authentication) {
        User user = getCurrentUser(authentication);
        JobApplication job = jobRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        if (!job.getUser().getId().equals(user.getId())) {
            return ResponseEntity.status(403).body("Unauthorized");
        }

        if (request.getCompanyName() != null) job.setCompanyName(request.getCompanyName());
        if (request.getRoleTitle() != null) job.setRoleTitle(request.getRoleTitle());
        if (request.getStatus() != null) job.setStatus(request.getStatus());
        if (request.getJobUrl() != null) job.setJobUrl(request.getJobUrl());
        if (request.getLocation() != null) job.setLocation(request.getLocation());
        if (request.getSalaryRange() != null) job.setSalaryRange(request.getSalaryRange());
        if (request.getAppliedDate() != null) job.setAppliedDate(request.getAppliedDate());
        if (request.getNotes() != null) job.setNotes(request.getNotes());

        return ResponseEntity.ok(jobRepository.save(job));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteJob(@PathVariable Long id, Authentication authentication) {
        User user = getCurrentUser(authentication);
        JobApplication job = jobRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        if (!job.getUser().getId().equals(user.getId())) {
            return ResponseEntity.status(403).body("Unauthorized");
        }

        jobRepository.delete(job);
        return ResponseEntity.ok("Deleted successfully");
    }
}