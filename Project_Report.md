# PLAYSCHOOL MANAGEMENT SYSTEM

## Cover Page

**PLAYSCHOOL MANAGEMENT SYSTEM**

By
**[Your Name] (Register No: [Your Register Number])**

Of
**[Your College/University Name]**
*(An Autonomous Institution)*

A PROJECT REPORT

Submitted to the
**FACULTY OF [YOUR DEPARTMENT, e.g., INFORMATION AND COMMUNICATION ENGINEERING]**

In partial fulfilment of the requirements for the award of the degree
Of
**[Your Degree, e.g., MASTER OF COMPUTER APPLICATIONS]**

**[Your University Name, e.g., ANNA UNIVERSITY]**

[City] – [Pincode]

[Month] [Year]

---

## BONAFIDE CERTIFICATE

Certified that this project report title **“PLAYSCHOOL MANAGEMENT SYSTEM”** is the bonafide work of **[Your Name] (Register Number: [Your Register Number])**, who carried out the project under my supervision. Certified further, that to the best of my knowledge the work reported herein does not form part of any other project report or dissertation on the basis of which a degree or award was conferred on an earlier occasion on this or any other candidates.

**SUPERVISOR**                                       **HEAD OF THE DEPARTMENT**
[Supervisor Name & Credentials]                      [HOD Name & Credentials]

Submitted to Project and Viva Examination held on ____________________

**Internal Examiner**                                **External Examiner**

---

## ACKNOWLEDGEMENT

I am elated to place in record our most sincere appreciation and thanks to our Founder **[Founder Name]** for providing large facilities for progress.

My sincere foremost thanks to our honourable Chairman **[Chairman Name]** for his sincere endeavour in educating me in his premier institution.

I express my gratitude to our beloved Correspondent **[Correspondent Name]** and sincere thanks to our Director **[Director Name]** for the facilities provided by them in the college.

I also express my gratitude to our Principal **[Principal Name]**, who inspired me a lot in completing the project.

I take this opportunity to thank **[HOD Name]** Head/ Professor of the Department of [Your Department] for their cooperation, which has helped me to complete the project.

I am happy to express our sincere thanks to my project internal guide **[Guide Name]**, Assistant Professor of the Department of [Your Department] for their encouragement and effort taken in directing me throughout the project.

I would like to express my thanks to the organization management who have kindly permitted me to undertake the project. I am also thankful to all the members of the organization for their support and providing the required information.

I am equally thankful to all faculty members, family and friends for their endless support throughout the project.

**[Your Name]**

---

## CONTENTS

**Title** | **Page No**
--- | ---
Abstract | i
List of Tables | ii
List of Figures | iii
**Chapter I: Introduction** | 
1.1 Problem Definition | 1
**Chapter II: System Analysis** | 
2.1 Existing System | 2
2.2 Proposed System | 2
**Chapter III: Development Environment** | 
3.1 Hardware Requirements | 3
3.2 Software Requirements | 3
3.3 Software Description | 4
**Chapter IV: System Design** | 
4.1 Data Model | 9
4.1.1 Entity Relationship Diagram | 9
4.1.2 Data Dictionary | 11
4.1.3 Table Relationship | 12
4.2 Process Model | 15
4.2.1 Context Analysis Diagram | 15
4.2.2 Data Flow Diagram | 16
**Chapter V: Software Development** | 
5.1 Modular Description | 19
**Chapter VI: Testing** | 
6.1 System Testing | 22
6.2 Test Data and Output | 25
6.2.1 Unit Testing | 25
6.2.2 Integration Testing | 28
6.3 Testing Techniques and Testing Strategies | 31
6.4 Validation Testing | 32
6.5 User Acceptance Testing | 35
**Chapter VII: System Implementation** | 
7.1 Introduction | 36
7.2 Implementation | 37
**Chapter VIII: Performance and Limitations** | 
8.1 Merits of the system | 38
8.2 Limitations of the system | 38
8.3 Future Enhancements | 38
**Chapter IX: Appendices** | 
9.1 Sample Screens and Reports | 39
9.2 User Manual | 42
9.3 Conclusion | 44
**Chapter X: References** | 45

---

## ABSTRACT

The Playschool Management System is a digital solution designed to automate and streamline the administration, academic, and communication processes of preschools and kindergartens. Traditional playschool management methods are often inefficient, relying heavily on physical paperwork to manage student records, admissions, fee collections, and parent communications. This fragmented approach makes it difficult to maintain accurate records and hampers effective school-parent interaction. 

This proposed system offers a centralized web-based platform tailored for three primary users: Administrators, Faculty, and Parents. Administrators can efficiently manage student admissions, faculty records, curriculum updates, galleries, and track fee payments. Faculty members can manage student information and academic progress, ensuring that parents are consistently informed. The Parent portal enhances transparency by providing authorized access to view their child's details, monitor curriculum, pay admission fees, engage in the parent corner, and raise queries seamlessly.

Built using the MERN stack (MongoDB, Express.js, React.js, Node.js), the platform boasts a robust, responsive, and user-friendly interface. Real-time dynamic updates allow the school to securely store and retrieve structured data without the redundancies of manual logging. By digitizing management processes and emphasizing strong parent-school communication, the Playschool Management System improves administrative productivity, data security, and accountability within early education institutions.

---

## CHAPTER I: INTRODUCTION

In today’s digital era, educational institutions at all levels, including early childhood education and playschools, require efficient infrastructure to manage their day-to-day operations. However, many playschools still rely on manual administration methods to manage admissions, process fees, dispatch announcements, and store student/faculty records. These traditional methods are not only time-consuming but also prone to physical data loss, redundancy, lack of transparency, and difficulty in information retrieval.

The Playschool Management System overcomes these challenges by providing an automated, centralized, and interactive digital platform. This system connects Administrators, Faculty, and Parents into a single coherent ecosystem. By adopting modern web technology, the administrative burden is minimized, fostering stronger parent-teacher associations, optimizing school resources, and ensuring accurate, secure organizational management.

### 1.1 PROBLEM STATEMENT

The major problems associated with traditional playschool administration systems include:

*   **Manual Administration:** School staff manage admissions and records manually, which takes more time and may cause clerical mistakes.
*   **No Real-Time Monitoring:** There is no centralized system to see current student statuses, pending fees, or active staff instantly.
*   **Unauthorized Access:** Sensitive student and financial records might be accessed by unauthorized individuals without proper digital permission or control.
*   **Poor Record Maintenance:** Student details, fee logs, and staff records are hard to physically store, organize, and check later.
*   **Security Issues:** There is a risk of physical data loss, record misuse, and no proper responsibility tracking for financial and academic data.

---

## CHAPTER II: SYSTEM ANALYSIS

System analysis is the study of the operations performed in a system, identifying its limitations, and designing improvements through computerization. It acts as a bridge between the real problem and the proposed computer-based solution.

### 2.1 EXISTING SYSTEM

The existing system relies on manual supervision, physical registers, and basic spreadsheet software for record-keeping. The administrative staff handles admissions via paper applications and physical receipts for fees. Parents have limited visibility into the school's daily activities, relying on occasional parent-teacher meetings or physical notices. There is no automated, real-time tracking for student and staff records.

**DISADVANTAGES**

1.  No real-time tracking of admissions and fees.
2.  High reliance on manual administrative workforce.
3.  Poor security control leading to data deterioration or unauthorized reading.
4.  Scattered record management across various offline ledgers.
5.  Poor communication channels between parents and the playschool faculty.

### 2.2 PROPOSED SYSTEM

The proposed Playschool Management System is a web-based automated MERN-stack solution. It provides targeted role-based access (Admin, Faculty, Parent) to securely manage the entire playschool workflow. The platform centralizes data storage, offering digital admissions, structured curriculum planning, a school gallery, fee tracking, and an interactive parent support functionality (Parent Queries and Parent Corner).

**ADVANTAGES**

1.  Streamlined and fully paperless admission and fee management in real time.
2.  Provides reliable, dynamic, and role-secured data access from anywhere.
3.  Promotes transparency with direct Parent dashboards for queries, fees, and curriculum checking.
4.  Automates record keeping, completely eliminating data redundancy and minimizing storage issues.
5.  Reduces manual workload for administrators and faculty, boosting productivity.

---

## CHAPTER III: DEVELOPMENT ENVIRONMENT

The Development Environment includes both hardware and software requirements. Hardware components are essential for local development and hosting, while software requirements encompass the OS, front-end tools, back-end runtimes, and the database necessary to power the application.

### 3.1 HARDWARE REQUIREMENTS

Processor and RAM play a vital role in the hardware process. For the development of this project, the following hardware requirements have been considered.

**Hardware Requirement**

<table border="1">
  <caption><b>Table 3.1 Hardware Requirements</b></caption>
  <tr>
    <td><b>Processor</b></td>
    <td>Multi-core Processor (e.g., Intel i5/i7 or AMD Ryzen)</td>
  </tr>
  <tr>
    <td><b>Hard Disk</b></td>
    <td>64GB</td>
  </tr>
  <tr>
    <td><b>RAM</b></td>
    <td>4GB</td>
  </tr>
  <tr>
    <td><b>Keyboard</b></td>
    <td>Standard Keyboard</td>
  </tr>
  <tr>
    <td><b>Network</b></td>
    <td>LAN connection</td>
  </tr>
</table>

### 3.2 SOFTWARE REQUIREMENTS

The software requirements include the operating system, front-end and back-end tools, database, IDE, and programming languages necessary for development.

**Software Requirement**

<table border="1">
  <caption><b>Table 3.2 Software Requirements</b></caption>
  <tr>
    <td><b>Operating System</b></td>
    <td>Windows 11</td>
  </tr>
  <tr>
    <td><b>Front End</b></td>
    <td>React.js, HTML, CSS, JavaScript</td>
  </tr>
  <tr>
    <td><b>Back End</b></td>
    <td>Node.js, Express.js</td>
  </tr>
  <tr>
    <td><b>Database</b></td>
    <td>MongoDB</td>
  </tr>
  <tr>
    <td><b>IDE</b></td>
    <td>Visual Studio Code</td>
  </tr>
</table>

### 3.3 SOFTWARE DESCRIPTION

**Operating System: Windows 11 / 10**
The operating system serves as the foundational layer managing hardware resources. Windows provides a robust, modern interface, and excellent compatibility for running Node.js environments and containerized databases.

**FRONT END:**
**React.js, HTML, CSS, JavaScript:**
React.js is a prominent component-based JavaScript library utilizing a virtual DOM for fast, dynamic, and highly interactive user interfaces. It enables the creation of reusable UI components for dashboards, forms, and galleries, heavily improving the maintainability of the Playschool application.

**BACK END:**
**Node.js + Express.js:**
Node.js allows JavaScript execution on the server side using the V8 engine, known for its scalable, non-blocking asynchronous architecture. Express.js acts as a minimalist web framework over Node.js, facilitating the creation of robust RESTful APIs. Together, they handle client requests, JSON web token (JWT) authentication, and manage secure communications between the React client and the database.

**DATABASE:**
**MongoDB:**
MongoDB is a scalable NoSQL database that stores data in flexible, JSON-like document structures. It easily handles dynamic schemas, making it perfect for handling diverse datasets such as Admissions, Faculties, Curriculums, Parent queries, and Contact Info models. Integrating with Mongoose ODM (Object Data Modeling) provides strict schema definitions, validation, and complex relationship mapping between collections.

---

## CHAPTER IV: SYSTEM DESIGN

### 4.1 DATA MODEL
An Entity Relationship Diagram (ERD) is a graphical representation of entities and their relationships in a database structure. Entity is mapped to a relational table. Entity set is a collection like entities. The relationship between two strong entities is set shown by using a diamond symbol. "E-R diagram are used to organize data as a relation, normalizing relations and finally obtaining a relational database model".

**Elements of an E-R diagram are:**
1. **Entity:** This specifies the real-life objects about which data is stored and is represented by a rectangle.
2. **Weak Entity:** This represents an entity that depends on another entity for identification and is represented by a double rectangle.
3. **Relationship:** This shows the association between two or more entities and is represented by a diamond.
4. **Cardinality:** This indicates the direction or cardinality of a relationship between entities and is represented by a directed line.
5. **Attribute:** This specifies the properties of an entity and is represented by an oval.
6. **Composite Attribute:** This is an attribute that can be divided into smaller sub-attributes and is represented by an oval with sub-ovals.

#### 4.1.1 ENTITY RELATIONSHIP DIAGRAM
An Entity Relationship Diagram (ERD) is a foundational design tool that visualizes the logical structure of the database.

```mermaid
erDiagram
    USER ||--o{ STUDENT : manages
    USER ||--o{ FACULTY : manages
    USER ||--o{ ADMISSION : reviews
    PARENT ||--|| STUDENT : "is guardian of"
    PARENT ||--o{ ADMISSION : submits
    PARENT ||--o{ PARENT_QUERY : logs
    FACULTY ||--o{ CURRICULUM : updates
    STUDENT ||--o{ PAYMENT : makes
    ADMISSION {
        string admissionId PK
        string studentName
        date dob
        string parentName
        string status
    }
    USER {
        string userId PK
        string username
        string password
        string role
    }
    STUDENT {
        string studentId PK
        string name
        string rollNumber
        string class
    }
    FACULTY {
        string facultyId PK
        string name
        string department
        string position
    }
    PAYMENT {
        string paymentId PK
        number amount
        date date
        string status
    }
```

**Key Entities:**
1. **User (Admin)**: Initial authority. Manages Admissions, Faculty, Parents, Curriculum, and settings.
2. **Faculty**: Connected to Students/Curriculum. Manages classroom updates and internal roster views.
3. **Parent**: Linked to an enrolled Student. Performs applications, fee tracking, and queries.
4. **Admission/Student**: Central entity storing child profiles, admission status, and guardian links.

#### 4.1.2 DATA DICTIONARY
A data dictionary or metadata repository is a centralized repository of information about data such as meaning, relationships to other data, origin, usage, and format. Database design is concerned with the data focus from the perspective of the system designer.

**NORMALIZATION:**
Normalization is a technique that organizes data attributes such that they are grouped to form stable, flexible and adaptive entities. It is process of decomposing unsatisfactory bad relations by breaking up their attributes into smaller relations.

**Table 4.1 User Table**
| S.No | Field | Type | Description | Constraint |
| --- | --- | --- | --- | --- |
| 1 | _id | ObjectId | Unique identifier for each user | Primary Key |
| 2 | username | String | Unique username for login | Not Null |
| 3 | password | String | Encrypted password | Not Null |
| 4 | role | String | User role (Admin/Faculty/Parent) | Not Null |

**Table 4.2 Student Table**
| S.No | Field | Type | Description | Constraint |
| --- | --- | --- | --- | --- |
| 1 | _id | ObjectId | Uniquely identifies each student | Primary Key |
| 2 | name | String | Full name of student | Not Null |
| 3 | rollNumber | String | Unique roll number | Not Null, Unique |
| 4 | class | String | Assigned grade/class | Not Null |
| 5 | parentEmail | String | Reference to parent contact | Not Null |

**Table 4.3 Faculty Table**
| S.No | Field | Type | Description | Constraint |
| --- | --- | --- | --- | --- |
| 1 | _id | ObjectId | Unique identifier for faculty | Primary Key |
| 2 | name | String | Name of the faculty member | Not Null |
| 3 | department | String | Department handled | Not Null |
| 4 | position | String | Job title (e.g., Senior Teacher) | Not Null |

**Table 4.4 Admission Table**
| S.No | Field | Type | Description | Constraint |
| --- | --- | --- | --- | --- |
| 1 | _id | ObjectId | Unique ID for admission request | Primary Key |
| 2 | studentName | String | Name of child seeking entry | Not Null |
| 3 | status | String | Current status (Pending/Approved) | Not Null |
| 4 | parentName | String | Guardian name | Not Null |

#### 4.1.3 TABLE RELATIONSHIP
A table relationship shows how two or more tables in a database are connected to each other. These connections help store data properly and avoid repeating the same information.

**Types Of Table Relationships:**
*   **One-to-One (1:1):** One record in a table is linked to only one record in another table (e.g., Student and their Primary Guardian).
*   **One-to-Many (1:N):** One record in a table is linked to many records in another table (e.g., One Class having many Students).
*   **Many-to-Many (M:N):** Many records in one table are linked to many records in another table using a junction table.

---

### 4.2 PROCESS MODEL
Process models are development processes of a similar nature that are grouped together into a model. A process model is a description of a process at the type level.

#### 4.2.1 CONTEXT ANALYSIS DIAGRAM (Level 0 DFD)
A context diagram, sometimes called a Level-0 Data Flow Diagram (DFD), is drawn to define and clarify the boundaries of a software system. It identifies the flow of information between the system and external entities.

```mermaid
graph LR
    A[Admin] -- manages users/data --> S((Playschool Management System))
    S -- reports/alerts --> A
    P[Parent] -- applies/queries --> S
    S -- status/receipts --> P
    F[Faculty] -- updates curriculum --> S
    S -- student details --> F
```

#### 4.2.2 DATA FLOW DIAGRAM
A data-flow diagram (DFD) represents the "flow" of data through an information system. It depicts the processes that are involved in a system to transfer data from the input to the file storage and reports generation.

**Level 1 DFD:**
A level-1 DFD notates each of the main sub-processes that together form the complete system. It is an "exploded view" of the context diagram.

```mermaid
graph TD
    User((User)) --> P1[Authentication Process]
    P1 --> DB[(User Store)]
    User --> P2[Admission Management]
    P2 --> DB2[(Admission Store)]
    User --> P3[Academic & Fee Mgmt]
    P3 --> DB3[(Student/Fee Store)]
    User --> P4[Communication Mgmt]
    P4 --> DB4[(Query Store)]
```

**Level 2 DFD:**
A level 2 DFD offers a more detailed look at the processes that make up an information system.

```mermaid
graph TD
    Admin --> P1.1[Validate Input]
    P1.1 --> P1.2[Update Database]
    P1.2 --> DB[(Core Records)]
    DB --> P1.3[Generate Log]
    P1.3 --> Admin
```

---

## CHAPTER V: SOFTWARE DEVELOPMENT

### 5.1 MODULAR DESCRIPTION
Modules in this system are grouped by user roles to ensure secure and efficient access to data.

**ADMIN MODULE**
The Admin module provides administrators with the ability to manage users and system data centrally.
*   **User Management:** Add, Update, and Delete Student, Faculty, or Parent accounts.
*   **Admission Approval:** Review submitted forms and update status to 'Approved' or 'Rejected'.
*   **System Configuration:** Update school contact info and global settings.
*   **Batch Operations:** Upload bulk data (JSON/CSV) for students and staff.

**FACULTY MODULE**
The Faculty module allows staff members to monitor student information and manage academic content.
*   **Roster Access:** View details of students in assigned classes.
*   **Curriculum Management:** Upload and update syllabus and activities for parent visibility.
*   **Attendance/Progress:** Monitor and log basic developmental milestones.

**PARENT MODULE**
The Parent module allows guardians to engage with the school and track their child's progress.
*   **Admission Application:** Submit comprehensive details for child enrollment.
*   **Fee Tracking:** View pending dues and record transaction IDs for payments.
*   **Parent Corner:** Raise queries or complaints directly to the administration.
*   **Status Monitoring:** Real-time visibility into admission status and academic updates.

---

## CHAPTER VI: TESTING

Testing implies verifying and validating that the application behaves strictly within requirement parameters under diverse conditions.

### 6.1 SYSTEM TESTING
Extensive tests evaluating both frontend components and RESTful API endpoints.
*   **Functional Testing:** Verifying API route guards—ensuring Parents cannot trigger Admin endpoints (e.g., deleting a Faculty).
*   **Performance Testing:** Examining MongoDB indexing to assure fast retrieval of the Gallery and student admissions list even sequentially.

### 6.2 TEST DATA AND OUTPUT

#### 6.2.1 Unit Testing

| NO | TEST TYPE | TEST INPUT | EXPECTED OUTPUT | RESULT |
| --- | --- | --- | --- | --- |
| 1 | Unit | Admin logs in with valid payload | Status 200, JWT Token provided | Success |
| 2 | Unit | Parent attempts to create Admission without vital child DOB | Status 400, "Validation Error: DOB Required" | Success |

#### 6.2.2 Integration Testing

| NO | TEST TYPE | TEST INPUT | EXPECTED OUTPUT | RESULT |
| --- | --- | --- | --- | --- |
| 1 | Integration | Admin approves an admission | Student status updates to "Approved", referenced in Parent collection. | Success |
| 2 | Integration | Frontend requests protected Gallery images without Token | API denies access (401 Unauthorized), app redirects to Login. | Success |

---

## CHAPTER VII: SYSTEM IMPLEMENTATION

Implementation encompasses moving the compiled MERN application into a production or live-testing state.

**Environment Setup:** Node.js must be configured with specific environment files `.env` dictating MongoDB URI strings, Port specifications, and JWT Secrets. 
**Deployment strategy:** Concurrently running the frontend (React optimized build) and the backend Express server.
**Maintenance:** Involves routine monitoring of database growth, backing up Admission documents, and refining the React UI across device breakpoints (Mobile/Tablets).

---

## CHAPTER VIII: PERFORMANCE AND LIMITATIONS

### 8.1 MERITS OF THE SYSTEM
*   **Paperless Environment:** Massive reduction in manual paperwork for admissions and financial tracking.
*   **High Scalability:** NoSQL (MongoDB) seamlessly handles thousands of JSON documents for queries, gallery images, and parent communications.
*   **Role-Based Security:** Stringent authentication barriers preventing unauthorized exposure of child data to external entities.

### 8.2 LIMITATIONS OF THE SYSTEM
*   **Internet Dependency:** The centralized web server mandates an active internet connection for any form of interaction.
*   **Payment Gateway Dependency:** Fee tracking relies on external interactions if a digital gateway isn't cleanly hooked (simulated internal logging requires manual reconciliation).

### 8.3 FUTURE ENHANCEMENTS
*   **Live CCTV Feeds:** Incorporating a secure API stream allowing parents to view their children in designated zones.
*   **Automated Payment Systems:** Integrating Stripe or Razorpay robustly for automated digital fee collection processing.
*   **Mobile Application:** Migrating the React frontend semantics into React Native for a dedicated iOS/Android Parent App wrapper.

---

## CHAPTER IX: APPENDICES

### 9.1 SAMPLE SCREENSHOTS
*(In a physical or finalized document, screenshots of the Admin Dashboard, the colorful responsive playschool landing page, and the admission forms will be affixed here.)*

### 9.2 USER MANUAL

**Accessing the Platform:**
Navigate via a standard web browser (Chrome/Edge/Safari) to the institutional web address.

**Administrator Workflow:**
1. Log in via the `/admin` or dedicated login portal with administrative credentials.
2. The dashboard displays aggregate counts of Students, Faculties, and pending Admission Requests.
3. Use the sidebar to navigate to "Admissions" to approve/reject children.
4. Navigate to "Gallery" and "Curriculum" to upload content that parents will visualize.

**Parent Workflow:**
1. Register/Login as a Parent.
2. For new students, navigate to the Admission Form and explicitly fill out the guardian specifics and child's documents.
3. Access the 'Parent Corner' to post inquiries to internal staff.
4. Ensure timely reading of notices regarding fee dues and syllabus expansions.

### 9.3 CONCLUSION

The Playschool Management System serves as a comprehensive operational backbone for modern early education centers. By heavily automating complex procedures like admission triaging, secure data structuring, and community engagement via portals, the institute can focus heavily on the children's pedagogy. Utilizing full-stack JavaScript (MERN), the solution is technically cohesive, rapid, and easily scalable for any future enhancements, providing robust and fault-tolerant interactions between parents and school administrations.

---

## CHAPTER X: REFERENCES

1. **Ethan Brown**, *Web Development with Node and Express*, O'Reilly Media. (RESTful APIs and middleware implementation).
2. **Alex Banks & Eve Porcello**, *Learning React: Modern Patterns for Developing React Apps*, O'Reilly Media. (Modern UI composition, hooks, state).
3. **Mongoose Documentation:** https://mongoosejs.com/docs - Reference for schema structuring and NoSQL interactions.
4. **React Router Documentation:** https://reactrouter.com/ - For managing administrative vs parent navigational guards.
5. **Express js API:** https://expressjs.com/ - Best practices in middleware API setups.

--- 
*(End of Report)*
