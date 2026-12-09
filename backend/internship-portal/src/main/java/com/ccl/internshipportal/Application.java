package com.ccl.internshipportal;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Document(collection = "applications")
public class Application {

    @Id
    private String id;

    // =====================================================
    // STUDENT INFORMATION
    // =====================================================

    private String studentId;
    private String fullName;
    private String email;
    private String mobile;
    private String dob;
    private String gender;
    private String college;
    private String branch;
    private String semester;


    // =====================================================
    // ACADEMIC INFORMATION
    // =====================================================

    private String cgpa;
    private String course;
    private String passingYear;
    private String currentSemester;


    // =====================================================
    // INTERNSHIP PREFERENCES
    // =====================================================

    private String department;
    private String preferredMonth;
    private String preferredLocation;
    private String duration;
    private String reason;


    // =====================================================
    // INTERNSHIP DETAILS
    // =====================================================

    private String mentor;
    private String internshipLocation;
    private String startMonth;


    // =====================================================
    // CERTIFICATE DETAILS
    // =====================================================

    /*
     * Actual date/time when internship starts.
     */
    private LocalDateTime internshipStartDate;

    /*
     * Date/time after which certificate becomes available.
     */
    private LocalDateTime certificateAvailableDate;


    // =====================================================
    // DOCUMENTS
    // =====================================================

    private String idCardFileName;
    private String nocFileName;


    // =====================================================
    // APPLICATION STATUS
    // =====================================================

    private String status;
    private String admin1Status;
    private String admin2Status;
    private String rejectionReason;


    // =====================================================
    // APPLICATION DATE
    // =====================================================

    private LocalDateTime appliedAt;


    // =====================================================
    // CONSTRUCTOR
    // =====================================================

    public Application() {
    }


    // =====================================================
    // ID
    // =====================================================

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }


    // =====================================================
    // STUDENT ID
    // =====================================================

    public String getStudentId() {
        return studentId;
    }

    public void setStudentId(String studentId) {
        this.studentId = studentId;
    }


    // =====================================================
    // FULL NAME
    // =====================================================

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }


    // =====================================================
    // EMAIL
    // =====================================================

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }


    // =====================================================
    // MOBILE
    // =====================================================

    public String getMobile() {
        return mobile;
    }

    public void setMobile(String mobile) {
        this.mobile = mobile;
    }


    // =====================================================
    // DOB
    // =====================================================

    public String getDob() {
        return dob;
    }

    public void setDob(String dob) {
        this.dob = dob;
    }


    // =====================================================
    // GENDER
    // =====================================================

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }


    // =====================================================
    // COLLEGE
    // =====================================================

    public String getCollege() {
        return college;
    }

    public void setCollege(String college) {
        this.college = college;
    }


    // =====================================================
    // BRANCH
    // =====================================================

    public String getBranch() {
        return branch;
    }

    public void setBranch(String branch) {
        this.branch = branch;
    }


    // =====================================================
    // SEMESTER
    // =====================================================

    public String getSemester() {
        return semester;
    }

    public void setSemester(String semester) {
        this.semester = semester;
    }


    // =====================================================
    // CGPA
    // =====================================================

    public String getCgpa() {
        return cgpa;
    }

    public void setCgpa(String cgpa) {
        this.cgpa = cgpa;
    }


    // =====================================================
    // COURSE
    // =====================================================

    public String getCourse() {
        return course;
    }

    public void setCourse(String course) {
        this.course = course;
    }


    // =====================================================
    // PASSING YEAR
    // =====================================================

    public String getPassingYear() {
        return passingYear;
    }

    public void setPassingYear(String passingYear) {
        this.passingYear = passingYear;
    }


    // =====================================================
    // CURRENT SEMESTER
    // =====================================================

    public String getCurrentSemester() {
        return currentSemester;
    }

    public void setCurrentSemester(String currentSemester) {
        this.currentSemester = currentSemester;
    }


    // =====================================================
    // DEPARTMENT
    // =====================================================

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }


    // =====================================================
    // PREFERRED MONTH
    // =====================================================

    public String getPreferredMonth() {
        return preferredMonth;
    }

    public void setPreferredMonth(String preferredMonth) {
        this.preferredMonth = preferredMonth;
    }


    // =====================================================
    // PREFERRED LOCATION
    // =====================================================

    public String getPreferredLocation() {
        return preferredLocation;
    }

    public void setPreferredLocation(String preferredLocation) {
        this.preferredLocation = preferredLocation;
    }


    // =====================================================
    // DURATION
    // =====================================================

    public String getDuration() {
        return duration;
    }

    public void setDuration(String duration) {
        this.duration = duration;
    }


    // =====================================================
    // REASON
    // =====================================================

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }


    // =====================================================
    // MENTOR
    // =====================================================

    public String getMentor() {
        return mentor;
    }

    public void setMentor(String mentor) {
        this.mentor = mentor;
    }


    // =====================================================
    // INTERNSHIP LOCATION
    // =====================================================

    public String getInternshipLocation() {
        return internshipLocation;
    }

    public void setInternshipLocation(String internshipLocation) {
        this.internshipLocation = internshipLocation;
    }


    // =====================================================
    // START MONTH
    // =====================================================

    public String getStartMonth() {
        return startMonth;
    }

    public void setStartMonth(String startMonth) {
        this.startMonth = startMonth;
    }


    // =====================================================
    // INTERNSHIP START DATE
    // =====================================================

    public LocalDateTime getInternshipStartDate() {
        return internshipStartDate;
    }

    public void setInternshipStartDate(
            LocalDateTime internshipStartDate) {

        this.internshipStartDate = internshipStartDate;
    }


    // =====================================================
    // CERTIFICATE AVAILABLE DATE
    // =====================================================

    public LocalDateTime getCertificateAvailableDate() {
        return certificateAvailableDate;
    }

    public void setCertificateAvailableDate(
            LocalDateTime certificateAvailableDate) {

        this.certificateAvailableDate =
                certificateAvailableDate;
    }


    // =====================================================
    // ID CARD FILE
    // =====================================================

    public String getIdCardFileName() {
        return idCardFileName;
    }

    public void setIdCardFileName(String idCardFileName) {
        this.idCardFileName = idCardFileName;
    }


    // =====================================================
    // NOC FILE
    // =====================================================

    public String getNocFileName() {
        return nocFileName;
    }

    public void setNocFileName(String nocFileName) {
        this.nocFileName = nocFileName;
    }


    // =====================================================
    // STATUS
    // =====================================================

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }


    // =====================================================
    // ADMIN 1 STATUS
    // =====================================================

    public String getAdmin1Status() {
        return admin1Status;
    }

    public void setAdmin1Status(String admin1Status) {
        this.admin1Status = admin1Status;
    }


    // =====================================================
    // ADMIN 2 STATUS
    // =====================================================

    public String getAdmin2Status() {
        return admin2Status;
    }

    public void setAdmin2Status(String admin2Status) {
        this.admin2Status = admin2Status;
    }


    // =====================================================
    // REJECTION REASON
    // =====================================================

    public String getRejectionReason() {
        return rejectionReason;
    }

    public void setRejectionReason(String rejectionReason) {
        this.rejectionReason = rejectionReason;
    }


    // =====================================================
    // APPLIED AT
    // =====================================================

    public LocalDateTime getAppliedAt() {
        return appliedAt;
    }

    public void setAppliedAt(LocalDateTime appliedAt) {
        this.appliedAt = appliedAt;
    }

}