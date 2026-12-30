# WageGuard-AI
A private Bangla & English payslip assistant for garment workers in Bangladesh.

Your work matters. Your pay should be clear.

A private, Bangla-first payslip verification assistant for garment workers in Bangladesh.

WageGuard AI is a Women Who AI hackathon project designed to help garment workers understand their payslips, review their working-hour records, and identify possible differences in their wages.

Our goal is simple: workers should be able to understand how they were paid without needing to understand complicated payroll language or advanced technology.

---

The Problem

Imagine working an entire month and receiving a payslip that you cannot fully understand.

It may contain:

- Basic salary
- Overtime payments
- Allowances
- Deductions
- Attendance information
- Final salary

A worker may have her own record of working hours but find different numbers on her payslip.

Understanding whether those numbers match can be difficult, especially when information is presented in complicated language or formats.

For women garment workers, accessible and private wage information can support better-informed decisions.

Our Solution

WageGuard AI aims to turn a confusing payslip into an understandable salary summary.

A worker will be able to:

1. Upload a photograph of her payslip.
2. Have the app read supported salary information.
3. Review and correct the information extracted from the image.
4. Compare payslip details with her own working-hour records.
5. Check confirmed information against applicable wage rules.
6. Receive a simple explanation in Bangla or English.
7. Save a private history of previous checks.

If a difference is found, WageGuard AI will explain what needs to be checked. It will not automatically accuse an employer or declare that wage theft has occurred.

---

How It Works

01 — Protect

Identify personal information such as names, phone numbers and worker IDs. Redact unnecessary information before external processing.

02 — Read

Use Optical Character Recognition (OCR) to extract information from a payslip photograph.

03 — Confirm

Show extracted information to the worker so she can review and correct mistakes before calculations.

04 — Compare

Compare confirmed payslip information with the worker's own records, such as overtime hours and attendance.

05 — Verify

Use a rules-based calculation system and versioned wage information to check applicable salary and overtime calculations.

06 — Explain

Present the result in simple Bangla or English, with an optional audio explanation.

---

Core Features

Feature| Purpose
Payslip reader| Extract information from supported payslip images.
Bangla explanations| Make salary information easier to understand.
Manual correction| Allow workers to fix incorrect OCR results.
Working-hour comparison| Compare payslip entries with personal records.
Wage-rule checker| Apply verified and date-specific wage rules.
Saved records| Keep a private history of previous checks.
Voice support| Make explanations accessible through audio.
Privacy controls| Give workers control over their information.

These are planned capabilities. Features will be labelled as implemented only after they have been built and tested.

---

Why WageGuard AI Is Different

A general chatbot can explain payroll concepts, but it may not have access to a worker's actual payslip or personal working-hour records.

WageGuard AI is designed around the worker's own information.

Our approach includes:

- Worker-confirmed information instead of blindly trusting extracted text.
- Rules-based calculations instead of asking an AI language model to perform wage arithmetic.
- Clear explanations of possible differences.
- Private records controlled by the worker.
- No automatic HR complaints or employer notifications.

AI should help workers understand their information, not make decisions on their behalf.

---

Privacy and Safety by Design

A payslip contains personal and potentially sensitive information. Protecting it is a central part of this project.

Our intended privacy principles:

- Minimise the personal information collected.
- Redact unnecessary identifying information before external processing.
- Do not use uploaded payslips to train AI models.
- Protect saved records with appropriate access controls.
- Never automatically send payslips or reports to employers.
- Do not share information without the worker's permission.
- Allow workers to review and delete their saved records.
- Avoid collecting information that the app does not need.

We will not describe the system as fully secure until its protections have been implemented and tested.

---

Important Limitations

WageGuard AI is a verification and documentation aid, not a legal authority.

- A payslip alone cannot prove how many hours someone worked.
- OCR can misread blurry or poorly formatted documents.
- Personal working-hour records may be incomplete.
- Wage rules depend on the applicable grade, job category and effective date.
- A detected difference does not automatically prove wrongdoing.
- The app cannot guarantee wage recovery or prevent workplace retaliation.

When information is uncertain, the app should clearly say so rather than guess.

---

Technology and Development

The project is being developed with a mobile-first approach.

Planned development components:

- Frontend: HTML, CSS and JavaScript.
- Android packaging: Capacitor.
- Source code: GitHub.
- Database and authentication: Supabase, subject to privacy and security review.
- Payslip text extraction: OCR.
- Wage calculations: Deterministic, versioned rules.
- Language support: Bangla and English.

The final technology choices may change during development and testing.

---

Development Roadmap

Stage| Planned work
1| Build the mobile-friendly interface.
2| Add payslip photo upload.
3| Implement OCR and manual correction.
4| Add Bangla and English explanations.
5| Build private saved records.
6| Add worker-confirmed working-hour comparisons.
7| Implement verified wage-rule calculations.
8| Test the application and prepare an Android APK.

---

Measuring Success

We want to measure real usefulness, not just technical features.

Our proposed evaluation questions include:

- How accurately can the app read supported payslip fields?
- Can workers easily correct reading mistakes?
- Are calculations correct against expert-reviewed examples?
- Can users understand the Bangla explanations?
- Can users access and delete their saved records?
- Do users understand the app's limitations?
- Do users feel in control of their information?

These are evaluation goals, not claims of achieved results.

---

Project Status

Current status: Hackathon MVP in development.

WageGuard AI is being developed for the Women Who AI online hackathon.

We aim to create a practical, accessible demonstration that shows how technology can make wage information easier to understand.

---

Our Vision

We imagine a future where a garment worker can look at her payslip, understand every important number, and keep track of her own records.

She should not need to be a payroll expert or a technology expert to understand how she was paid.

Clear pay information. Private by design. Worker in control.

---

Disclaimer

WageGuard AI is an independent hackathon project. It is intended to support payslip understanding, record comparison and documentation. It does not provide legal advice, determine legal violations, or replace qualified labour-rights organisations, unions, lawyers or government authorities.

---

Built with the belief that understanding your pay should be simple and accessible to everyone.
