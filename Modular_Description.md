## 5.1 Modular Description 

### Modules: 
*   **Admin**
*   **Faculty**
*   **Parent**

---

### **ADMIN**
The Admin module provides administrators with the ability to manage users and system data centrally within the Playschool Management System.

*   Administrators log in using a unique username and encrypted password.
*   After login, the admin can perform the following operations:
    *   **Change Password:** Update the admin account password for enhanced security.
    *   **Add/Update/Delete User:** Full management of Student, Faculty, and Parent accounts.
    *   **Admission Approval:** Review, approve, or reject incoming admission applications from parents.
    *   **Batch Operations:** Upload bulk student and staff details into the system using JSON/CSV formats.
    *   **System Configuration:** Update foundational school details, contact info, and global settings displayed on the UI.
    *   **Search and Filter Users:** Efficiently locate users based on name, role, or department.
    *   **Logout:** Securely exit from the session after administrative tasks.
*   The admin acts as the central authority responsible for user management and system access control.
*   Administrators do not have access to view internal parent-faculty private communications unless specifically authorized.

---

### **FACULTY**
The Faculty module allows staff members and teachers to monitor student information and manage academic execution.

*   Faculty members log in using a valid username and password.
*   After login, the faculty can perform the following operations:
    *   **Change Password:** Update the account password for security purposes.
    *   **Roster Access:** View details of students in assigned classes, including names and emergency contact data.
    *   **Curriculum Management:** Upload and update syllabus, activities, and educational content for parent visibility.
    *   **Attendance/Progress Monitoring:** Log and track basic developmental milestones or attendance for enrolled students.
    *   **Logout:** Securely exit from the system after monitoring or update tasks.
*   Staff users have view-access to student demographics but limited modification privileges to core records.
*   Faculty members are not permitted to add or delete user accounts or modify admission statuses.

---

### **PARENT**
The Parent module allows guardians to formally engage with the school, apply for enrollment, and track their child's progress.

*   Parents log in using their registered credentials.
*   After login, parents can perform the following operations:
    *   **Change Password:** Update account credentials for security.
    *   **Admission Application:** Submit comprehensive digital forms and child documentation for admission.
    *   **Status Monitoring:** Real-time visibility into the status of admission requests (Pending/Approved/Rejected).
    *   **Parent Corner & Queries:** Directly log support tickets, queries, or concerns to the administration.
    *   **Fee Tracking:** View pending dues, structured fee reports, and record transaction IDs for payments.
    *   **Curriculum Viewer:** Read-only access to the academic syllabus and school event gallery updates.
    *   **Logout:** Securely exit from the dashboard.
*   Parents only have access to data related to their own children and general school updates.
*   If no application is present, the system displays a "No admission data found" message.
