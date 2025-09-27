Role
permissions (in-depth)
\
For each role: Can View, Can Do (actions), Cannot View / Restricted.
\
Assumption: “own” means the user’s own record (student’s own profile, parent’s child). All “view” allowances assume role-specific filters — e.g. Faculty → students in assigned classes only. Backend must enforce these rules
frontend - only
hiding
is
not
acceptable.
\

\
Admin (super-admin)
Can view
Everything across all modules (students, staff, salaries, financial reports, audit logs, system settings).


Full student dossiers (personal, academic, financial, documents).


Full HR data: salaries, bank details, appraisal records.


All audit logs and system integrations.


Can
do
\
;
;(Create / update / delete users) & roles
assign
permissions.

\

\
Override/modify any data (students, fees, hostel, exams, library).


\
Run backups,
export
reports, configure
integrations.

\

Approve scholarships/concessions, high-level financial transactions.


Cannot view / Restricted
\
None by default — but recommend: separate “super-admin” from operational admin
require
MFA
for any deletions or salary
view / changes
and
keep
all
such
actions
logged & reviewed.

\

\

\
Principal (
if kept as role / high-level viewer
)
Can view
\
Institution-wide KPIs & reports (admissions, pass %, placements, finances summary).


Department summaries (attendance, results).


Specific student/staff details on request (read-only unless given admin perms).


Can
do
\
Publish
circulars/announcements.

\
Approve high-level actions (policies, major financial approvals).


View audit summaries.


Cannot view / Restricted
\
Direct payroll edits (unless also an Admin/HR)
raw
salary
bank
details
should
be
masked.

\
Individual-level sensitive HR docs unless requested and logged.



HOD (
if present)
Can
view
\
Department student lists, attendance, internal marks and academic progress
for their department.


\
Faculty
assignments
and
workload
within
department.

\

\
Can
do
\
Approve
lesson
plans, recommend
exam
registers, request
transfers / allocations
for students.


\
Request faculty
assignment
changes.

\

\
Cannot view / Restricted
\
College-wide financials, full audit logs, bank account/salary details
for staff outside view of
HR.

\

\
Salary details (only HR/Admin).



Faculty
Can view
\
Student records only
for students in their assigned
classes / subjects
: academic history, attendance
for those subjects, submitted assignments, exam registrations.


Course
materials, lesson
plans
status, class rosters.


Can do
Mark attendance for their classes.


Upload lesson plans, materials, internal assessment marks.


Enter marks for assigned subjects and raise grade exceptions to Exam Cell.


Send class announcements.


Cannot view / Restricted
Student financial records (full ledgers) — maybe see “fees pending” flag but not payment history or receipt links (unless business requires).


Full personal sensitive fields (student’s guardian bank details, other students outside their classes).


HR payroll/salary details.


Audit logs (except own activity log limited).



Non-teaching staff (clerks, admissions clerks)
Can view
Module-specific UI they’re assigned to: e.g., admissions clerks view application queue; finance clerks view payment entry screens for payments they process.


Student basic profile (name/contact/ID) needed for verification.


Can do
Data entry: admit students, upload documents, create receipts (if permitted), process forms.


Verify documents and mark verification status.


Cannot view / Restricted
Salary data, sensitive HR docs.


Full financial reports / exports unless Accounts role gives permission.


Audit logs beyond their own actions.



Student
Can view
Their own full profile (personal, academic, attendance, fees summary, hostel, library loans, placements status).


Own exam schedule, hall ticket, results, download receipts for their payments.


Course course materials for their enrolled subjects.


Can do
Apply for exams, hostel, transport, leave requests, grievance, placements applications.


Pay fees online and download receipts.


Submit assignments/upload documents (their own).


Cannot view / Restricted
Other students’ profiles (strictly prohibited).


Other students’ marks, attendance, or financials.


Payroll, staff salaries, audit logs.


Internal notes by staff about other students (unless exposed via official channels).



Parent
Can view
Child’s profile: attendance, results, fee dues, notifications.


Receipts for payments they made for the child (if account linked).


Can do
Pay the child’s fees (if allowed), view/download receipts, view attendance and results.


Receive targeted notifications.


Cannot view / Restricted
Other students’ data.


Sensitive child data requiring consent (medical, disciplinary notes) — show summary only or require consent/logging.


Staff data, payroll, audit logs.



Exam Cell
Can view
All exam scheduling data, registered students for exams, hall ticket generation preview for any student.


Marks submissions across disciplines (for processing), exam analytics and result drafts.


Can do
Create exam sessions, approve registrations, publish results, process revaluation and backlog workflows.


Lock/unlock marks entry windows.


Cannot view / Restricted
Financial bank account numbers, payroll information.


Full HR salary data.


Internal staff-only private notes (unless relevant).


Audit logs limited to exam-related actions.



Librarian
Can view
Full book catalog, borrower history, student contact info necessary for issuing/overdue notices.


Student borrow records, fines, overdue lists.


Can do
Issue/return books, add/edit book records, process fines, upload digital resources.


Generate library reports.


Cannot view / Restricted
Student financial ledgers beyond library fines & payments (no full fees data).


Salaries and HR payroll.


Private disciplinary notes.



Accounts Officer
Can view
Full financial data: fee ledgers for any student, receipts, payment gateway logs, scholarship/concession data, college-level finance reports.


Bank reconciliation reports.


Can do
Record manual payments, issue receipts, adjust ledgers, approve concessions, generate financial reports and tax documents.


Export finance data.


Cannot view / Restricted
HR payroll edit (unless HR+Accounts combined) — viewing payroll may be allowed for reconciliation but editing should be restricted.


Private student docs not related to finance (discipline notes etc) unless needed and logged.


Raw audit logs beyond finance unless Admin grants.



Hostel Warden
Can view
Hostel blocks/rooms, allocations, mess attendance, grievance/leave requests for hostel students.


Student basic profile for allocated students and emergency contact.


Can do
Allocate/transfer rooms, approve hostel leave, manage mess attendance & billing entries (or trigger billing to Accounts).


Resolve grievances and file records.


Cannot view / Restricted
Full student financial ledgers beyond hostel/ mess charges (detailed fees: no).


Payroll and HR data.


Academic marks (except as needed for disciplinary/eligibility checks, only via request).



Placement Officer
Can view
Company database, job postings, eligible student lists (filtered by criteria), application statuses, offers.


Student resumes (for applicants), interview schedules.


Can do
Post jobs, schedule interviews, shortlist students, export candidate lists, upload offer letters.


Cannot view / Restricted
Student financials & fees (no).


HR payroll.


Sensitive student medical/disciplinary files.



Transport Officer
Can view
Bus fleet, routes & capacity, allocations of students to buses, transport fee ledger.


Can do
Allocate students to bus routes, update route statuses, collect transport fees (or hand to Accounts), view GPS if enabled.


Cannot view / Restricted
Salaries (unless HR assignment), academic records, exam marks.


Full student financial ledgers beyond transport fees.



Company HR (external)
Can view
Company profile pages they create, job posts they own, applicants who applied to their job (resume & public application data).
 Can do


Post jobs, view applicants for their posts, schedule interviews on slots provided, offer letters for their selected candidates.
 Cannot view / Restricted


Any internal student data beyond what applicant submits (no access to full student profiles or contact unless student accepted terms).


Internal college dashboards, financials, payroll, audit logs.



Sensitive data — treat specially
Fields that should be masked or accessible only to very few roles:
Bank account / payment method numbers (mask to last 4 digits). Visible to Accounts (full), Admin (full). Students can see their own bank/payment history but not system logs.


Staff salaries & payroll details — HR + Admin only (view); editing restricted to HR+Admin with MFA.


Audit logs — Admin only (limit to super-admin); partial logs (own activity) available to other roles.


Student disciplinary records, medical records — limited to Admin, HOD (on need), Campus Counsellor; not broadly visible.


Personal identifiers (Aadhaar/National ID) — store encrypted; view only by Admin/Higher-privileged staff and with logging.


File downloads (certificates, ID proofs) — authorized roles only and logging.



Compact permission matrix (quick pasteable)
(Modules vs Roles — V=view, C=create/update/delete, - = no access, M = masked partial view)
Module \ Role
Admin
Principal
HOD
Faculty
Staff
Student
Parent
ExamCell
Librarian
Accounts
Warden
Placement
Transport
CompanyHR
Users
C
-
-
-
-
-
-
-
-
-
-
-
-
-
Students (full)
V/C
V
V(dep)
V(dep)/M*
V(basic)
V(self)
V(child)
V(reg)
V(borrow)
M(fin)
V(hostel)
V(applicants)
V(alloc)
-
Financials (fees)
V/C
M
-
-
-
M(self)
M(child)
-
-
V/C
M
-
M
-
Payroll
V/C
M
-
-
-
-
-
-
-
M
-
-
-
-
Exams
V/C
V
V(dep)
V(assign)/C
-
V(self)
V(child)
V/C
-
-
-
-
-
-
Hostel
V/C
M
-
-
V(ops)
V(self)
M(child)
-
-
M
V/C
-
-
-
Library
V/C
-
-
V
V(ops)
V(self)
V(child)
-
V/C
-
-
-
-
-
Placement
V/C
-
-
-
-
V(self)
-
-
-
-
-
V/C
-
V(post)
Transport
V/C
-
-
-
V(ops)
V(self)
V(child)
-
-
M
V
-
V/C
-
Notifications
V/C
V
V
V
V
V
V
V
V
V
V
V
V
-
Audit Logs
V
-
-
-
-
-
-
-
-
-
-
-
-
-

* M = masked / limited: Faculty sees academic & attendance, but financials masked (fees due flag only).
 This matrix is a starting point — refine per your college policy.
