package com.ccl.internshipportal;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.List;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.locks.ReentrantLock;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.ccl.internshipportal.repository.ApplicationRepository;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = {
        "http://127.0.0.1:5500",
        "http://localhost:5500"
})
public class ApplicationController {

    private final ApplicationRepository applicationRepository;

    private final String UPLOAD_DIR = "uploads";

    /*
     * One lock per student ID.
     *
     * This prevents two simultaneous requests for the same
     * student from passing the 30-day check together.
     */
    private final ConcurrentHashMap<String, ReentrantLock> studentLocks =
            new ConcurrentHashMap<>();


    // =====================================================
    // CERTIFICATE TEST MODE
    // =====================================================

    private static final boolean TEST_MODE = true;

    private static final long TEST_DURATION_SECONDS = 10;


    // =====================================================
    // CONSTRUCTOR
    // =====================================================

    public ApplicationController(
            ApplicationRepository applicationRepository) {

        this.applicationRepository = applicationRepository;
    }


    // =====================================================
    // SUBMIT APPLICATION
    // =====================================================

    @PostMapping
    public ResponseEntity<?> submitApplication(

            @RequestParam(required = false)
            String studentId,

            @RequestParam String fullName,
            @RequestParam String email,
            @RequestParam String mobile,
            @RequestParam String dob,
            @RequestParam String gender,
            @RequestParam String college,
            @RequestParam String branch,
            @RequestParam String semester,

            @RequestParam String cgpa,
            @RequestParam String course,
            @RequestParam String passingYear,
            @RequestParam String currentSemester,

            @RequestParam String department,
            @RequestParam String preferredMonth,
            @RequestParam String preferredLocation,
            @RequestParam String duration,
            @RequestParam String reason,

            @RequestPart MultipartFile idCard,
            @RequestPart MultipartFile noc) {

        // =================================================
        // VALIDATE STUDENT ID
        // =================================================

        if (studentId == null || studentId.trim().isEmpty()) {

            return ResponseEntity
                    .badRequest()
                    .body("Student ID is required");
        }

        // Remove accidental spaces
        String normalizedStudentId = studentId.trim();


        // =================================================
        // LOCK THIS STUDENT'S SUBMISSION
        // =================================================

        ReentrantLock studentLock =
                studentLocks.computeIfAbsent(
                        normalizedStudentId,
                        key -> new ReentrantLock()
                );

        studentLock.lock();

        try {

            // =================================================
            // CHECK LAST 30 DAYS
            // =================================================

            LocalDateTime cutoff =
                    LocalDateTime.now().minusDays(30);

            boolean alreadyApplied =
                    applicationRepository
                            .existsByStudentIdAndAppliedAtAfter(
                                    normalizedStudentId,
                                    cutoff
                            );

            if (alreadyApplied) {

                return ResponseEntity
                        .status(409)
                        .body(
                                "You have already submitted an application. "
                                + "You can apply again after 30 days."
                        );
            }


            // =================================================
            // CREATE UPLOADS FOLDER
            // =================================================

            Path uploadPath = Paths.get(UPLOAD_DIR);

            if (!Files.exists(uploadPath)) {

                Files.createDirectories(uploadPath);
            }


            // =================================================
            // SAVE COLLEGE ID
            // =================================================

            String idCardFileName =
                    saveFile(idCard);


            // =================================================
            // SAVE NOC
            // =================================================

            String nocFileName =
                    saveFile(noc);


            // =================================================
            // CREATE APPLICATION
            // =================================================

            Application application = new Application();

            application.setStudentId(normalizedStudentId);

            application.setFullName(fullName);
            application.setEmail(email);
            application.setMobile(mobile);
            application.setDob(dob);
            application.setGender(gender);
            application.setCollege(college);
            application.setBranch(branch);
            application.setSemester(semester);

            application.setCgpa(cgpa);
            application.setCourse(course);
            application.setPassingYear(passingYear);
            application.setCurrentSemester(currentSemester);

            application.setDepartment(department);
            application.setPreferredMonth(preferredMonth);
            application.setPreferredLocation(preferredLocation);
            application.setDuration(duration);
            application.setReason(reason);


            // =================================================
            // DOCUMENTS
            // =================================================

            application.setIdCardFileName(idCardFileName);
            application.setNocFileName(nocFileName);


            // =================================================
            // INITIAL STATUS
            // =================================================

            application.setStatus("PENDING");
            application.setAdmin1Status("PENDING");
            application.setAdmin2Status("PENDING");


            // =================================================
            // APPLICATION DATE
            // =================================================

            application.setAppliedAt(LocalDateTime.now());


            // =================================================
            // CERTIFICATE DATES
            // =================================================

            application.setInternshipStartDate(null);
            application.setCertificateAvailableDate(null);


            // =================================================
            // SAVE TO MONGODB
            // =================================================

            Application savedApplication =
                    applicationRepository.save(application);


            // =================================================
            // RESPONSE
            // =================================================

            return ResponseEntity.ok(
                    new ApplicationResponse(
                            "Application submitted successfully",
                            savedApplication.getId()
                    )
            );

        } catch (Exception e) {

            return ResponseEntity
                    .internalServerError()
                    .body(
                            "Application submission failed: "
                                    + e.getMessage()
                    );

        } finally {

            // Always release the lock
            studentLock.unlock();
        }
    }


    // =====================================================
    // GET ALL APPLICATIONS
    // =====================================================

    @GetMapping
    public List<Application> getAllApplications() {

        return applicationRepository
                .findAllByOrderByAppliedAtDesc();
    }


    // =====================================================
    // GET APPLICATIONS FOR ADMIN 2
    // ONLY ADMIN 1 APPROVED APPLICATIONS
    // =====================================================

    @GetMapping("/admin2/pending")
    public List<Application> getAdmin2Applications() {

        return applicationRepository
                .findByAdmin1StatusOrderByAppliedAtDesc(
                        "APPROVED"
                );
    }


    // =====================================================
    // GET APPLICATION BY ID
    // =====================================================

    @GetMapping("/{id}")
    public ResponseEntity<?> getApplicationById(
            @PathVariable String id) {

        return applicationRepository
                .findById(id)
                .map(application ->
                        ResponseEntity.ok(application)
                )
                .orElseGet(() ->
                        ResponseEntity
                                .notFound()
                                .build()
                );
    }


    // =====================================================
    // GET APPLICATION BY STUDENT ID
    // =====================================================

    @GetMapping("/student/{studentId}")
    public ResponseEntity<?> getApplicationByStudentId(
            @PathVariable String studentId) {

        List<Application> applications =
                applicationRepository
                        .findByStudentIdOrderByAppliedAtDesc(
                                studentId
                        );

        if (applications.isEmpty()) {

            return ResponseEntity
                    .notFound()
                    .build();
        }

        // Return latest application
        return ResponseEntity.ok(
                applications.get(0)
        );
    }


    // =====================================================
    // ADMIN 1 APPROVE
    // =====================================================

    @PutMapping("/{id}/admin1/approve")
    public ResponseEntity<?> admin1Approve(
            @PathVariable String id) {

        Application application =
                applicationRepository
                        .findById(id)
                        .orElse(null);

        if (application == null) {

            return ResponseEntity
                    .notFound()
                    .build();
        }

        application.setAdmin1Status("APPROVED");

        // Overall application waits for Admin 2
        application.setStatus("PENDING");

        applicationRepository.save(application);

        return ResponseEntity.ok(
                "Application approved by Admin 1"
        );
    }


    // =====================================================
    // ADMIN 1 REJECT
    // =====================================================

    @PutMapping("/{id}/admin1/reject")
    public ResponseEntity<?> admin1Reject(
            @PathVariable String id,
            @RequestParam String reason) {

        Application application =
                applicationRepository
                        .findById(id)
                        .orElse(null);

        if (application == null) {

            return ResponseEntity
                    .notFound()
                    .build();
        }

        application.setAdmin1Status("REJECTED");
        application.setStatus("REJECTED");
        application.setRejectionReason(reason);

        applicationRepository.save(application);

        return ResponseEntity.ok(
                "Application rejected by Admin 1"
        );
    }


    // =====================================================
    // ADMIN 2 FINAL APPROVE + ALLOCATION
    // =====================================================

    @PutMapping("/{id}/admin2/approve")
    public ResponseEntity<?> admin2Approve(
            @PathVariable String id,
            @RequestBody Admin2ApprovalRequest request) {

        Application application =
                applicationRepository
                        .findById(id)
                        .orElse(null);

        // APPLICATION NOT FOUND
        if (application == null) {

            return ResponseEntity
                    .notFound()
                    .build();
        }


        // ADMIN 1 APPROVAL CHECK
        if (!"APPROVED".equals(
                application.getAdmin1Status())) {

            return ResponseEntity
                    .badRequest()
                    .body(
                            "Application is not approved by Admin 1"
                    );
        }


        // VALIDATE ADMIN 2 DATA
        if (request.getMentor() == null ||
                request.getMentor().trim().isEmpty()) {

            return ResponseEntity
                    .badRequest()
                    .body("Mentor is required");
        }

        if (request.getLocation() == null ||
                request.getLocation().trim().isEmpty()) {

            return ResponseEntity
                    .badRequest()
                    .body("Internship location is required");
        }

        if (request.getStartMonth() == null ||
                request.getStartMonth().trim().isEmpty()) {

            return ResponseEntity
                    .badRequest()
                    .body("Start month is required");
        }

        if (request.getDuration() == null ||
                request.getDuration().trim().isEmpty()) {

            return ResponseEntity
                    .badRequest()
                    .body("Internship duration is required");
        }


        // SAVE ADMIN 2 ALLOCATION
        application.setMentor(request.getMentor());
        application.setInternshipLocation(request.getLocation());
        application.setStartMonth(request.getStartMonth());
        application.setDuration(request.getDuration());


        // INTERNSHIP START DATE
        LocalDateTime internshipStartDate =
                LocalDateTime.now();

        application.setInternshipStartDate(
                internshipStartDate
        );


        // CALCULATE CERTIFICATE AVAILABLE DATE
        LocalDateTime certificateAvailableDate =
                calculateCertificateDate(
                        internshipStartDate,
                        request.getDuration()
                );

        application.setCertificateAvailableDate(
                certificateAvailableDate
        );


        // FINAL APPROVAL
        application.setAdmin2Status("APPROVED");
        application.setStatus("APPROVED");


        // SAVE APPLICATION
        applicationRepository.save(application);

        return ResponseEntity.ok(
                "Final approval and internship allocation completed"
        );
    }


    // =====================================================
    // CALCULATE CERTIFICATE DATE
    // =====================================================

    private LocalDateTime calculateCertificateDate(
            LocalDateTime internshipStartDate,
            String duration) {

        if (TEST_MODE) {

            return internshipStartDate.plusSeconds(
                    TEST_DURATION_SECONDS
            );
        }

        int numberOfDays = extractDays(duration);

        return internshipStartDate.plusDays(numberOfDays);
    }


    // =====================================================
    // EXTRACT NUMBER FROM DURATION
    // =====================================================

    private int extractDays(String duration) {

        try {

            String numberOnly =
                    duration.replaceAll("[^0-9]", "");

            if (numberOnly.isEmpty()) {

                throw new IllegalArgumentException(
                        "Invalid internship duration: " + duration
                );
            }

            return Integer.parseInt(numberOnly);

        } catch (NumberFormatException e) {

            throw new IllegalArgumentException(
                    "Invalid internship duration: " + duration
            );
        }
    }


    // =====================================================
    // ADMIN 2 FINAL REJECT
    // =====================================================

    @PutMapping("/{id}/admin2/reject")
    public ResponseEntity<?> admin2Reject(
            @PathVariable String id,
            @RequestParam String reason) {

        Application application =
                applicationRepository
                        .findById(id)
                        .orElse(null);

        if (application == null) {

            return ResponseEntity
                    .notFound()
                    .build();
        }

        application.setAdmin2Status("REJECTED");
        application.setStatus("REJECTED");
        application.setRejectionReason(reason);

        applicationRepository.save(application);

        return ResponseEntity.ok(
                "Application rejected by Final Administrator"
        );
    }


    // =====================================================
    // SAVE FILE
    // =====================================================

    private String saveFile(
            MultipartFile file) throws IOException {

        if (file == null || file.isEmpty()) {

            throw new IOException(
                    "Required document is missing"
            );
        }

        String originalName = file.getOriginalFilename();

        if (originalName == null) {

            originalName = "document.pdf";
        }

        String fileName =
                System.currentTimeMillis()
                        + "_"
                        + originalName;

        Path filePath =
                Paths.get(UPLOAD_DIR)
                        .resolve(fileName);

        Files.copy(
                file.getInputStream(),
                filePath
        );

        return fileName;
    }


    // =====================================================
    // ADMIN 2 REQUEST CLASS
    // =====================================================

    public static class Admin2ApprovalRequest {

        private String mentor;
        private String location;
        private String startMonth;
        private String duration;


        public String getMentor() {
            return mentor;
        }

        public void setMentor(String mentor) {
            this.mentor = mentor;
        }


        public String getLocation() {
            return location;
        }

        public void setLocation(String location) {
            this.location = location;
        }


        public String getStartMonth() {
            return startMonth;
        }

        public void setStartMonth(String startMonth) {
            this.startMonth = startMonth;
        }


        public String getDuration() {
            return duration;
        }

        public void setDuration(String duration) {
            this.duration = duration;
        }
    }


    // =====================================================
    // RESPONSE CLASS
    // =====================================================

    public static class ApplicationResponse {

        private String message;
        private String applicationId;

        public ApplicationResponse(
                String message,
                String applicationId) {

            this.message = message;
            this.applicationId = applicationId;
        }

        public String getMessage() {
            return message;
        }

        public String getApplicationId() {
            return applicationId;
        }
    }
}