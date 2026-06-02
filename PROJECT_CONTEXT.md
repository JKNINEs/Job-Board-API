# Job Board Backend Context

I am building a Nest.js + MongoDB backend for a job board platform.

## Main Workflow

1. Auth with two roles:
   - employer
   - jobseeker

2. Employer:
   - create/read/update/delete jobs
   - manage job applications

3. Jobseeker:
   - create profile
   - upload resume PDF
   - upload avatar image
   - browse/search/filter jobs
   - apply for jobs

4. Job Board:
   - list published jobs
   - search by title/keyword
   - filter by location, employment type, work mode, salary, skills

5. Applications:
   - jobseeker applies to jobs
   - employer reviews applicants
   - prevent duplicate applications

## Recommended Collections

### users
- _id
- email
- passwordHash
- role: employer | jobseeker | admin
- status: active | suspended | deleted
- lastLoginAt
- createdAt
- updatedAt

### employer_profiles
- _id
- userId
- companyName
- companyDescription
- logoUrl
- website
- industry
- companySize
- location
- contactEmail
- phone
- isVerified
- createdAt
- updatedAt

### jobseeker_profiles
- _id
- userId
- firstName
- lastName
- headline
- phone
- location
- education[]
- experiences[]
- skills[]
- resumeFileId
- avatarFileId
- expectedSalary
- availability
- createdAt
- updatedAt

### jobs
- _id
- employerId
- title
- description
- requirements[]
- responsibilities[]
- employmentType: full_time | part_time | contract | internship
- workMode: onsite | remote | hybrid
- location
- salaryMin
- salaryMax
- currency
- experienceLevel: entry | junior | mid | senior
- educationLevel
- skills[]
- status: draft | published | closed | archived
- applicationDeadline
- createdAt
- updatedAt

### applications
- _id
- jobId
- jobseekerId
- employerId
- resumeFileId
- coverLetter
- status: submitted | reviewing | shortlisted | rejected | hired | withdrawn
- submittedAt
- updatedAt

### files
- _id
- ownerId
- type: resume | avatar | company_logo
- originalName
- mimeType
- size
- url
- storageKey
- createdAt

## Relationships

- users 1-1 employer_profiles
- users 1-1 jobseeker_profiles
- employer_profiles 1-M jobs
- jobseeker_profiles M-M jobs through applications
- users 1-M files

## Important Edge Cases

- users.email must be unique
- applications should have unique index on jobId + jobseekerId
- jobseeker cannot apply to the same job twice
- jobseeker cannot apply if job status is not published
- jobseeker cannot apply after applicationDeadline
- employer cannot create applications
- employer cannot apply to own job
- employer can only edit/delete jobs they own
- deleting jobs should use status archived/closed instead of hard delete
- uploaded files should not be stored directly in MongoDB
- store file metadata and URL/path in files collection
- salary should use salaryMin/salaryMax/currency, not one salary field