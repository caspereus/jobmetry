export const en = {
  common: {
    none: "None",
    save: "Save",
    cancel: "Cancel",
    loading: "Loading",
    na: "N/A",
    mainNavigation: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    footer: "Footer",
    signOut: "Sign out",
    appName: "Jobmetry",
    upTo: "Up to {amount}",
    to: "to",
    day: "1 day",
    days: "{count} days",
    min: "{count} min",
    hr: "{count} hr",
    hrMin: "{hours} hr {minutes} min",
  },
  settings: {
    title: "Settings",
    sections: {
      label: "Settings sections",
      account: "Account",
      profile: "Public profile",
      preferences: "Preferences",
    },
    account: {
      title: "Account",
      description: "Your profile and account actions.",
      managementTitle: "Account management",
      signOutTitle: "Sign out",
      signOutDescription: "Sign out of your account on this device.",
      deleteTitle: "Delete account",
      deleteDescription:
        "Permanently delete your account and all associated data. This cannot be undone.",
      deleteAction: "Delete account",
      deleteConfirmTitle: "Delete your account?",
      deleteConfirmDescription:
        "This permanently deletes your account, applications, interview prep, and related data. You cannot undo this.",
      deleteConfirmAction: "Yes, delete account",
      deleteLoading: "Deleting…",
      deleteError: "Could not delete your account. Please try again.",
    },
    preferences: {
      title: "Preferences",
      description: "Language and appearance for your workspace.",
    },
    language: {
      title: "Language",
      description: "Choose the language for the interface.",
      label: "Display language",
    },
    theme: {
      title: "Appearance",
      description: "Choose light, dark, or match this device.",
      label: "Color theme",
      light: "Light",
      dark: "Dark",
      system: "System",
    },
    profile: {
      title: "Profile",
    },
    publicProfile: {
      title: "Public profile",
      description:
        "Curate a shareable page with your experience, education, and skills. Private until you publish.",
      visibilityTitle: "Visibility",
      basicsTitle: "Basics",
      linksTitle: "Links",
      featuredCvTitle: "Featured CV",
      featuredCvHint:
        "Only CVs with an active share link can be featured on your public page.",
      featuredCvEmpty:
        "Enable sharing on a CV first, then pick it here.",
      experienceTitle: "Experience",
      educationTitle: "Education",
      skillsTitle: "Skills",
      usernameHint:
        "3–30 characters. Lowercase letters, numbers, and hyphens only.",
      published: "Published",
      draft: "Draft",
      publishedHint: "Anyone with your link can view this profile.",
      draftHint: "Only you can see this profile until you publish.",
      publish: "Publish",
      unpublish: "Unpublish",
      copyLink: "Copy link",
      copied: "Copied",
      publishToShare: "Click Publish to save and make this link work for anyone.",
      addLink: "Add link",
      addExperience: "Add experience",
      addEducation: "Add education",
      remove: "Remove",
      saving: "Saving…",
      skillsHint: "Separate skills with commas.",
      openPreview: "Open page",
      previewEmptyHeadline: "Add a headline to introduce yourself",
      emptyLinks: "No links yet. Add portfolio, LinkedIn, or GitHub.",
      emptyExperience:
        "No experience yet. Add roles you want on your public page.",
      emptyEducation:
        "No education yet. Add schools or programs to show publicly.",
      fields: {
        username: "Username",
        displayName: "Display name",
        headline: "Headline",
        bio: "Bio",
        avatarUrl: "Avatar URL",
        jobTitle: "Job title",
        company: "Company",
        location: "Location",
        startDate: "Start",
        endDate: "End",
        description: "Description",
        school: "School",
        degree: "Degree",
        skills: "Skills",
      },
      placeholders: {
        username: "your-name",
        displayName: "Your name",
        headline: "Product designer · Frontend engineer",
        bio: "A short summary of what you do and what you are looking for.",
        avatarUrl: "https://…",
        linkLabel: "Label",
        linkUrl: "https://…",
        date: "2022",
        datePresent: "Present",
        skills: "TypeScript, React, Product design",
      },
      errors: {
        usernameRequired: "Choose a username of at least 3 characters before saving.",
        usernameInvalid:
          "Username can only use lowercase letters, numbers, and hyphens (not at the start or end).",
        copyFailed: "Could not copy the link. Try again.",
        publishBeforeCopy: "Publish your profile before copying the link.",
      },
      toast: {
        saved: "Profile saved",
        savedPublished: "Your public profile link is live.",
        savedDraft: "Saved as a private draft.",
        saveError: "Could not save your profile.",
      },
    },
  },
  sidebar: {
    search: {
      label: "Search",
      placeholder: "Search",
    },
  },
  nav: {
    dashboard: {
      label: "Dashboard",
      shortLabel: "Home",
      description: "Overview of your job search",
    },
    applications: {
      label: "Applications",
      shortLabel: "Apps",
      description: "Track every role you apply to",
    },
    calendar: {
      label: "Calendar",
      shortLabel: "Calendar",
      description: "Interviews and reminders",
    },
    analytics: {
      label: "Analytics",
      shortLabel: "Stats",
      description: "Funnel, outcomes, and what converts",
    },
    cv: {
      label: "Resume",
      shortLabel: "Resume",
      description: "Build resumes like a document",
    },
    prep: {
      label: "Answer bank",
      shortLabel: "Answers",
      description: "Reusable interview answers",
    },
    settings: {
      label: "Settings",
      shortLabel: "Settings",
      description: "Preferences and account",
    },
    admin: {
      label: "Admin",
      shortLabel: "Admin",
      description: "Product usage across all accounts",
    },
    more: {
      label: "More",
      shortLabel: "More",
      sheetTitle: "More",
      sheetDescription: "Resume, interview answers, and search stats",
    },
  },
  pages: {
    dashboard: {
      title: "Dashboard",
      description: "Your job search at a glance.",
      primaryAction: "Add application",
      primaryActionAria: "Add a new job application",
      emptyTitle: "No applications yet",
      emptyDescription:
        "Start tracking your job search by adding your first application.",
    },
    applications: {
      title: "Applications",
      description: "Manage and organize every role you pursue.",
      primaryAction: "New application",
      primaryActionAria: "Create a new job application",
      emptyTitle: "Your pipeline is empty",
      emptyDescription: "Add applications to see status and notes here.",
    },
    calendar: {
      title: "Calendar",
      description: "Upcoming interviews, calls, and reminders.",
      primaryAction: "Schedule event",
      primaryActionAria: "Schedule a new calendar event",
      emptyTitle: "Nothing scheduled",
      emptyDescription: "Add interviews and reminders to stay on track.",
    },
    analytics: {
      title: "Analytics",
      description: "Funnel, outcomes, interviews, and what channels convert.",
      primaryAction: "View applications",
      primaryActionAria: "View all applications",
      emptyTitle: "Not enough data",
      emptyDescription:
        "Analytics will populate once you start tracking applications.",
    },
    cv: {
      title: "Resume",
      description: "Write and format your resume like a document.",
      primaryAction: "New CV",
      primaryActionAria: "Create a new CV",
      emptyTitle: "No CVs yet",
      emptyDescription:
        "Create a CV and edit it like a document — toolbar, formatting, and autosave.",
    },
    prep: {
      title: "Answer bank",
      description:
        "Build your own library of interview Q&A. Add custom questions or start from a template.",
      primaryAction: "Add question",
      primaryActionAria: "Add a new interview question",
      emptyTitle: "No questions yet",
      emptyDescription:
        "Add a question to start building answers you can reuse in interviews.",
    },
    settings: {
      title: "Settings",
      description: "Customize your workspace and notification preferences.",
      primaryAction: "Save changes",
      primaryActionAria: "Save settings changes",
      emptyTitle: "Configure your workspace",
      emptyDescription: "Profile and preferences coming soon.",
    },
    admin: {
      title: "Admin",
      description: "Who is using Jobmetry, and which accounts have logged applications.",
      primaryAction: "Refresh",
      primaryActionAria: "Refresh admin metrics",
      emptyTitle: "No usage yet",
      emptyDescription: "Metrics appear once people sign in and log applications.",
    },
  },
  applications: {
    status: {
      wishlist: "Wishlist",
      preparing: "Preparing",
      applied: "Applied",
      screening: "Screening",
      assessment: "Assessment",
      interviewing: "Interviewing",
      waiting: "Waiting",
      offer: "Offer",
      accepted: "Accepted",
      rejected: "Rejected",
      ghosted: "Ghosted",
      withdrawn: "Withdrawn",
      archived: "Archived",
    },
    workplace: {
      remote: "Remote",
      hybrid: "Hybrid",
      onsite: "Onsite",
    },
    employment: {
      full_time: "Full time",
      part_time: "Part time",
      contract: "Contract",
      internship: "Internship",
      freelance: "Freelance",
      temporary: "Temporary",
    },
    quickAdd: {
      company: "Company",
      role: "Role",
      status: "Status",
      appliedDate: "Applied date",
      jobUrl: "Job URL",
      submit: "Add application",
      saving: "Adding…",
      cancel: "Cancel",
      fullForm: "More fields",
    },
    form: {
      cv: "Resume",
      cvNone: "No resume linked",
      cvEmptyHint: "No resumes yet.",
      cvCreateLink: "Create one",
    },
    delete: "Delete",
    archive: "Archive",
    archiveAll: "Archive all",
    archiveAllAria: "Archive all {count} non-archived applications",
    selectedCount: "{count} selected",
    archivableCount: "{count} ready to archive",
    clearSelection: "Clear",
    deleteConfirmTitle: "Delete {count} application(s)?",
    deleteConfirmDescription: "This cannot be undone.",
    archiveAllConfirmTitle: "Archive all {count} application(s)?",
    archiveAllConfirmDescription:
      "Non-archived applications will be moved to archived. You can change their status later.",
    archiveConfirmTitle: "Archive {count} application(s)?",
    archiveConfirmDescription:
      "Selected applications will be moved to archived. You can change their status later.",
    toast: {
      created: "Application added",
      createdDescription: "The role is now in your pipeline.",
      updated: "Application updated",
      updatedDescription: "Your changes have been saved.",
      bulkAdded: "Applications added",
      bulkAddedDescription: "Redirecting to your applications…",
      imported: "Applications imported",
      importedDescription: "Redirecting to your applications…",
      archived: "Applications archived",
      deleted: "Applications deleted",
      statusUpdated: "Status updated",
      statusUpdatedDescription: "The application has been moved.",
      validationError: "Please fix the highlighted fields.",
      genericError: "Something went wrong. Please try again.",
    },
    bulkAdd: {
      pageTitle: "Bulk add applications",
      pageDescription:
        "Add multiple applications manually or import them from a CSV file.",
      title: "Add manually",
      description:
        "Fill in several applications at once. Empty rows are ignored.",
      addRow: "Add row",
      removeRow: "Remove row {number}",
      rowLabel: "Row {number}",
      submit: "Add {count} application(s)",
      saving: "Adding…",
      noRows: "Enter at least one application with a company and position.",
      fixErrors: "Fix the highlighted fields before submitting.",
    },
    import: {
      pageTitle: "Import applications",
      pageDescription: "Upload a CSV file to add multiple applications at once.",
      singleAdd: "Add one",
      howItWorksTitle: "Import from CSV",
      howItWorksDescription:
        "Download the template, fill in your applications, then upload the CSV. Rows with validation errors are skipped.",
      downloadTemplate: "Download CSV template",
      fileLabel: "CSV file",
      chooseFile: "Choose file",
      invalidFileType: "Please upload a .csv file.",
      columnsTitle: "Supported columns",
      requiredColumns: "Required: {columns}",
      optionalColumns:
        "Optional: current_status, job_url, location, workplace_type, employment_type, source, applied_date, salary_minimum, salary_maximum, salary_currency, priority, job_description, notes",
      previewTitle: "Preview",
      previewDescription:
        "{total} rows found — {valid} valid, {invalid} with errors",
      row: "Row",
      validation: "Validation",
      importValid: "Import {count} application(s)",
      importing: "Importing…",
      importedCount: "Imported {count} application(s).",
      failedCount: "{count} row(s) failed during import.",
      importFailed: "Failed to import applications.",
      backToApplications: "Back to applications",
      importCsv: "Bulk add",
      importCsvAria: "Add multiple applications at once",
    },
    sort: {
      appliedDate: "Applied date",
      company: "Company",
      status: "Status",
      updatedAt: "Last updated",
    },
    table: {
      company: "Company",
      position: "Position",
      status: "Current status",
      applied: "Applied date",
      location: "Location",
      workplaceType: "Workplace type",
      source: "Source",
      priority: "Priority",
      next: "Next activity",
      updatedAt: "Last updated",
    },
    filters: {
      title: "Filters",
      sheetDescription: "Narrow your applications by status, source, workplace, or priority.",
      noneActive: "None",
      done: "Done",
      allStatuses: "All statuses",
      active: "Active",
      allSources: "All sources",
      allWorkplaceTypes: "All workplace types",
      notSet: "Not set",
      allPriorities: "All priorities",
      filterByStatus: "Filter by status",
      filterBySource: "Filter by source",
      filterByWorkplace: "Filter by workplace type",
      filterByPriority: "Filter by priority",
      resetFilters: "Reset filters",
    },
    followUp: {
      open: "Follow up templates",
      title: "Follow up templates",
      description:
        "Choose a category, pick a tone, edit the draft, then copy it into your email.",
      editHint: "Edit anything you need, then copy into your email.",
      subject: "Subject",
      body: "Message",
      copyBody: "Copy message",
      copyAll: "Copy all",
      copied: "Copied",
      back: "Back",
      placeholders: {
        recruiterName: "[Recruiter Name]",
        interviewDate: "[Interview Date]",
      },
      categories: {
        follow_up_application: {
          title: "Follow up application",
          description: "Check in after applying with no response yet",
        },
        thank_recruiter: {
          title: "Thank recruiter",
          description: "Send appreciation after a conversation or interview",
        },
        ask_interview_result: {
          title: "Ask for interview result",
          description: "Ask politely about a decision or next steps",
        },
        reschedule_interview: {
          title: "Reschedule interview",
          description: "Request a new time for a scheduled interview",
        },
        request_deadline_extension: {
          title: "Request deadline extension",
          description: "Ask for more time on an assignment or offer response",
        },
        negotiate_offer: {
          title: "Negotiate offer",
          description: "Open a constructive conversation about an offer",
        },
        decline_offer: {
          title: "Decline offer",
          description: "Decline an offer professionally and gratefully",
        },
      },
      templates: {
        follow_up_application_polite: {
          title: "Polite check in",
          description: "Warm and professional status ask",
          subject: "Following up on my application for {position} at {company}",
          body: `Dear {recruiterName},

I hope this email finds you well. I recently applied for the {position} role at {company} and wanted to kindly follow up on my application.

I remain very interested in the opportunity and would appreciate any update on the hiring timeline when convenient.

Thank you for your time and consideration.

Best regards,
{userName}`,
        },
        follow_up_application_brief: {
          title: "Short and direct",
          description: "Concise follow up without extra detail",
          subject: "Quick follow up on {position} at {company}",
          body: `Dear {recruiterName},

I am writing to follow up on my application for the {position} role at {company}.

I remain interested and would welcome any update when you have a moment.

Thank you,
{userName}`,
        },
        follow_up_application_value_add: {
          title: "With a value add",
          description: "Follow up while sharing a relevant note or update",
          subject: "Update and follow up on {position} at {company}",
          body: `Dear {recruiterName},

I hope you are doing well. I applied for the {position} role at {company} and wanted to follow up while sharing a brief update.

Since applying, I [brief relevant update, project, or achievement]. I remain excited about the opportunity and believe my background continues to align well with what the team is looking for.

I would appreciate any update on the process when convenient.

Best regards,
{userName}`,
        },
        thank_recruiter_after_interview: {
          title: "After interview",
          description: "Full thank you after a formal interview",
          subject: "Thank you for the interview for {position} at {company}",
          body: `Dear {recruiterName},

Thank you for taking the time to speak with me about the {position} role at {company} on {interviewDate}.

I enjoyed learning more about the team and the opportunity, and our conversation reinforced my interest in joining {company}.

Please let me know if I can provide any additional information. I look forward to hearing about next steps.

Best regards,
{userName}`,
        },
        thank_recruiter_after_screening: {
          title: "After screening call",
          description: "Warm note after an initial recruiter screen",
          subject: "Thank you for our conversation about {position} at {company}",
          body: `Dear {recruiterName},

Thank you for speaking with me today about the {position} role at {company}.

I appreciated learning more about the role and the hiring process. Our conversation made me even more interested in the opportunity, and I would be glad to continue to the next step.

Please feel free to reach out if you need anything else from me.

Best regards,
{userName}`,
        },
        thank_recruiter_quick: {
          title: "Quick thanks",
          description: "Short appreciation note",
          subject: "Thank you for your time today",
          body: `Dear {recruiterName},

Thank you for your time today discussing the {position} role at {company}. I enjoyed the conversation and remain enthusiastic about the opportunity.

Looking forward to next steps.

Best regards,
{userName}`,
        },
        ask_interview_result_polite: {
          title: "Polite status ask",
          description: "Gentle check in on the decision",
          subject: "Checking in on next steps for {position} at {company}",
          body: `Dear {recruiterName},

I hope you are doing well. I am writing to follow up on the interview for the {position} role at {company} on {interviewDate}.

I remain enthusiastic about the opportunity and would appreciate any update on the hiring decision or next steps when you have a chance.

Thank you again for your time.

Best regards,
{userName}`,
        },
        ask_interview_result_timeline: {
          title: "Ask about timeline",
          description: "Focus on when a decision might come",
          subject: "Quick question on timeline for {position} at {company}",
          body: `Dear {recruiterName},

I hope you are well. Following our interview for the {position} role at {company} on {interviewDate}, I wanted to ask whether there is an updated timeline for next steps.

I remain very interested and am happy to provide any additional information that would be helpful.

Thank you for the update whenever convenient.

Best regards,
{userName}`,
        },
        ask_interview_result_brief: {
          title: "Short check in",
          description: "Brief and low pressure",
          subject: "Follow up on {position} interview at {company}",
          body: `Dear {recruiterName},

I wanted to briefly follow up on the {position} interview at {company} on {interviewDate}.

I remain interested and would appreciate any update when available.

Thank you,
{userName}`,
        },
        reschedule_interview_conflict: {
          title: "Schedule conflict",
          description: "Request a new time due to a conflict",
          subject: "Request to reschedule our interview for {position} at {company}",
          body: `Dear {recruiterName},

I am looking forward to our interview for the {position} role at {company}, currently scheduled for {interviewDate}.

Unfortunately, I have a conflict at that time and would like to kindly request rescheduling. I am flexible and happy to accommodate times that work best for you and the team.

Please let me know a few alternative slots that would be convenient, and I will confirm promptly.

Thank you for your understanding.

Best regards,
{userName}`,
        },
        reschedule_interview_travel: {
          title: "Travel or logistics",
          description: "Reschedule due to travel or logistics",
          subject: "Need to reschedule interview for {position} at {company}",
          body: `Dear {recruiterName},

Thank you again for scheduling the interview for the {position} role at {company} on {interviewDate}.

Due to a travel and logistics issue, I am unable to make that time and would like to request a new slot. I can be available on [suggest 2 or 3 options], and I am also open to other times that work better for the team.

I apologize for the inconvenience and appreciate your help rearranging.

Best regards,
{userName}`,
        },
        reschedule_interview_flexible: {
          title: "Offer several options",
          description: "Ask to move the time while offering availability",
          subject: "Availability update for {position} interview at {company}",
          body: `Dear {recruiterName},

I am writing about our interview for the {position} role at {company} scheduled for {interviewDate}.

Would it be possible to move it to another time? I am available on [option 1], [option 2], and [option 3], and I can also adjust to what works best for the interviewers.

Thank you for considering this request.

Best regards,
{userName}`,
        },
        request_deadline_extension_assignment: {
          title: "For an assignment",
          description: "Ask for more time on a take home or task",
          subject: "Request for a short extension on the {position} assignment",
          body: `Dear {recruiterName},

Thank you for the opportunity to continue in the process for the {position} role at {company}.

I am writing to kindly request a short extension on the assignment deadline. I want to submit thoughtful work, and a bit more time would help me do that well.

Please let me know if a revised deadline would be possible. I appreciate your flexibility.

Best regards,
{userName}`,
        },
        request_deadline_extension_offer: {
          title: "For an offer response",
          description: "Ask for more time before accepting or declining",
          subject: "Request for more time to respond to the {company} offer",
          body: `Dear {recruiterName},

Thank you again for the offer for the {position} role at {company}. I am grateful for the opportunity and taking it seriously.

I would like to kindly request a short extension on the response deadline so I can review the details carefully and make a thoughtful decision.

Please let me know if that would be possible. Thank you for your understanding.

Best regards,
{userName}`,
        },
        request_deadline_extension_brief: {
          title: "Short request",
          description: "Concise ask for a few more days",
          subject: "Short extension request for {position} at {company}",
          body: `Dear {recruiterName},

Could I please request a short extension on the current deadline related to the {position} role at {company}?

A few extra days would help me submit my best response. Thank you for considering this.

Best regards,
{userName}`,
        },
        negotiate_offer_call: {
          title: "Request a call",
          description: "Open negotiation by asking for a conversation",
          subject: "Regarding the offer for {position} at {company}",
          body: `Dear {recruiterName},

Thank you again for the offer for the {position} role at {company}. I am excited about the opportunity and grateful for the team's confidence in me.

Before I confirm, I would like to discuss a few details of the package to ensure it aligns with the scope of the role and my experience. I am confident we can find a mutually good outcome.

Would you be open to a brief call this week to discuss? I am flexible on timing.

Thank you for your consideration.

Best regards,
{userName}`,
        },
        negotiate_offer_written: {
          title: "Written counter",
          description: "Share a clear written counter proposal",
          subject: "Discussion of the offer for {position} at {company}",
          body: `Dear {recruiterName},

Thank you for the offer for the {position} role at {company}. I am enthusiastic about joining the team and appreciate the time invested throughout the process.

Based on the role scope and my experience, I would like to propose [specific ask, for example base salary, signing bonus, or remote flexibility]. I believe this would create a strong foundation for a successful start.

I am happy to discuss further and remain flexible where helpful. Thank you again for the opportunity.

Best regards,
{userName}`,
        },
        negotiate_offer_total_comp: {
          title: "Total compensation focus",
          description: "Discuss the overall package, not only base pay",
          subject: "Follow up on total compensation for {position} at {company}",
          body: `Dear {recruiterName},

Thank you for sharing the offer for the {position} role at {company}. I am excited about the chance to contribute and want to make sure we land on a package that works well for both sides.

I would like to discuss the overall compensation package, including [salary, bonus, equity, benefits, or start date]. My goal is a balanced outcome that reflects the role and supports a strong commitment from me.

Would you be open to continuing the conversation?

Best regards,
{userName}`,
        },
        decline_offer_grateful: {
          title: "Grateful decline",
          description: "Warm and respectful decline",
          subject: "Regarding the offer for {position} at {company}",
          body: `Dear {recruiterName},

Thank you very much for offering me the {position} role at {company}. I am grateful for the time you and the team invested throughout the process.

After careful consideration, I have decided to decline the offer. This was not an easy decision, and I have deep respect for {company} and the work you are doing.

I wish you and the team every success, and I hope our paths may cross again in the future.

Warm regards,
{userName}`,
        },
        decline_offer_another_role: {
          title: "Accepted another role",
          description: "Decline because you took a different opportunity",
          subject: "Update on the offer for {position} at {company}",
          body: `Dear {recruiterName},

Thank you again for the offer for the {position} role at {company} and for the generous support throughout the process.

I wanted to let you know that I have accepted another opportunity and will need to decline. I truly appreciated getting to know the team and learning more about {company}.

I wish everyone continued success and hope we may stay in touch.

Best regards,
{userName}`,
        },
        decline_offer_brief: {
          title: "Short decline",
          description: "Concise and professional",
          subject: "Decision on the {position} offer at {company}",
          body: `Dear {recruiterName},

Thank you for the offer for the {position} role at {company}. After careful thought, I have decided to decline.

I appreciate your time and wish the team all the best.

Best regards,
{userName}`,
        },
      },
    },
  },
  interviews: {
    stageType: {
      recruiter_screening: "Recruiter screening",
      hiring_manager: "Hiring manager interview",
      technical: "Skills interview",
      live_coding: "Live exercise",
      take_home: "Take-home assignment",
      system_design: "Case study",
      culture_fit: "Culture fit",
      final: "Final interview",
      offer_discussion: "Offer discussion",
      custom: "Custom",
    },
    status: {
      pending: "Pending",
      scheduled: "Scheduled",
      completed: "Completed",
      passed: "Passed",
      failed: "Failed",
      cancelled: "Cancelled",
    },
    format: {
      phone: "Phone",
      video: "Video call",
      in_person: "In person",
      async: "Async assignment",
      hybrid: "Hybrid",
    },
    notScheduled: "Not scheduled",
    prepareFor: "Prepare for {name}",
    toast: {
      stageCreated: "Stage added",
      stageCreatedDescription: "The interview stage is now on your timeline.",
      stageUpdated: "Stage updated",
      stageUpdatedDescription: "Your changes have been saved.",
      stageDeleted: "Stage deleted",
      statusUpdated: "Stage status updated",
      stagesReordered: "Stages reordered",
      reminderCreated: "Reminder scheduled",
      reminderCreatedDescription: "You will be reminded before the interview.",
      genericError: "Something went wrong. Please try again.",
    },
  },
  calendar: {
    controls: {
      today: "Today",
      previousMonth: "Previous month",
      nextMonth: "Next month",
    },
    legend: {
      interviews: "Interviews",
      reminders: "Reminders",
    },
    schedule: {
      title: "Schedule",
      count: "{count} events this month",
      empty: "Nothing scheduled this month.",
      emptyDescription: "Interviews and reminders will show up here.",
    },
    event: {
      details: "Event details",
      daySchedule: "Day schedule",
      followUp: "Follow up: {name}",
      forStage: "For {name}",
      more: "+{count} more",
      openDayAria: "Open schedule for {date}",
      noEventsThatDay: "Nothing scheduled this day.",
      prepare: "Prepare",
      joinMeeting: "Join meeting",
      viewApplication: "View application",
      closeAria: "Close",
    },
  },
  analytics: {
    presets: {
      "30d": "Last 30 days",
      "90d": "Last 90 days",
      "365d": "Last 12 months",
      all: "All time",
      custom: "Custom range",
    },
    dateFilter: {
      ariaLabel: "Analytics date range",
      title: "Date range",
      preset: "Preset",
      from: "From",
      to: "To",
    },
    sections: {
      funnel: "Funnel & timing",
      outcomes: "Outcomes",
      interviews: "Interview health",
    },
    view: {
      noApplicationsInRange: "No applications in this range",
      noApplicationsInRangeDescription:
        "Widen the date range or add applied dates.",
      submittedInRangeOne: "{count} submitted application in range",
      submittedInRangeMany: "{count} submitted applications in range",
      minSampleHint: "Rates need at least 3 applications.",
      metricDefinitions: "Metric definitions",
      defaultDrawerTitle: "Applications",
    },
    metrics: {
      responseRate: {
        label: "Response rate",
        definition: "Applications that got any reply, including rejections.",
        definitionLong:
          "Share of applications that got any reply, including rejections.",
      },
      interviewRate: {
        label: "Interview rate",
        definition: "Applications with a reply that reached an interview.",
        definitionLong:
          "Share of applications with a reply that reached an interview.",
      },
      offerRate: {
        label: "Offer rate",
        definition: "Applications in interviews that reached an offer.",
        definitionLong:
          "Share of applications in interviews that reached an offer.",
      },
      averageResponseTime: {
        label: "Response time",
        definition: "Days from apply to last status update.",
        definitionLong: "Average days from apply to last status update.",
      },
      averageHiringDuration: {
        label: "Hiring duration",
        definition: "Days from apply to final outcome.",
        definitionLong: "Average days from apply to final outcome.",
      },
      winRate: {
        label: "Win rate",
        definition: "Applications that ended in an accepted offer.",
        definitionLong:
          "Share of submitted applications that ended in an accepted offer.",
      },
      ghostRate: {
        label: "Ghost rate",
        definition: "Applications marked as ghosted.",
        definitionLong: "Share of submitted applications marked as ghosted.",
      },
      withdrawRate: {
        label: "Withdraw rate",
        definition: "Applications you withdrew.",
        definitionLong: "Share of submitted applications you withdrew.",
      },
      offerAcceptanceRate: {
        label: "Offer acceptance",
        definition: "Offers you accepted.",
        definitionLong: "Share of offers that you accepted.",
      },
      timeToFirstInterview: {
        label: "Time to interview",
        definition: "Days from apply to first interview stage.",
        definitionLong:
          "Average days from apply to the first interview stage date.",
      },
      interviewPassRate: {
        label: "Interview pass rate",
        definition: "Interview stages marked passed vs failed.",
        definitionLong:
          "Share of interview stages with a pass/fail outcome that passed.",
      },
    },
    periodComparison: {
      title: "Vs previous period",
      vsPrevious: "Compared to {from} – {to} ({count} apps)",
      up: "+{value} pp",
      down: "−{value} pp",
      flat: "No change",
    },
    cards: {
      needApplications: "Need {min}+ applications (n={count})",
      needRecords: "Need {min}+ records (n={count})",
      numeratorOfDenominator: "{numerator} of {denominator}",
      basedOnOne: "Based on {count} application",
      basedOnMany: "Based on {count} applications",
      inspectAria: "{label}: {value}. {detail}. View applications.",
    },
    charts: {
      overTime: {
        title: "Applications over time",
        description: "Applications by date in this range",
        empty: "No submitted applications in this date range.",
        srLabel: "Bar chart of submitted applications over time. Total {total} applications.",
        barAriaOne: "{label}: {count} application",
        barAriaMany: "{label}: {count} applications",
        inspectTitle: "Applications on {label}",
        footerOne: "{total} submission in range. Select a bar to view applications.",
        footerMany: "{total} submissions in range. Select a bar to view applications.",
      },
      bySource: {
        title: "Applications by source",
        empty: "No source data for this date range.",
        rowAria: "{label}: {count} applications",
        srApplications: " applications",
        inspectTitle: "Applications from {label}",
      },
      conversion: {
        title: "Conversion rate by source",
        empty: "No source data for this date range.",
        source: "Source",
        applications: "Applications",
        responseRate: "Response rate",
        interviewRate: "Interview rate",
        sampleTooSmall: "Sample size too small (n={count})",
        insufficientData: "Insufficient data, {count} applications",
        responseRateAria: "{label} response rate {rate}",
        inspectTitle: "Applications from {label}",
        inspectDescription:
          "Applications counted toward this source's response rate.",
        responsesTitle: "{label} responses",
        responsesDescription:
          "{numerator} of {denominator} applications received a response.",
        interviewsTitle: "{label} interviews",
        interviewsDescription:
          "{numerator} of {denominator} responses reached an interview.",
      },
      rejections: {
        title: "Rejections by stage",
        empty: "No rejections recorded in this date range.",
        rowAria: "{label}: {count} rejections",
        srRejections: " rejections",
      },
      status: {
        title: "Status distribution",
        empty: "No status data for this date range.",
        rowAria: "{label}: {count} applications ({share}%)",
        inspectTitle: "{label} applications",
      },
      byWorkplace: {
        title: "Conversion by workplace",
        empty: "No workplace data for this date range.",
        dimension: "Workplace",
      },
      byEmployment: {
        title: "Conversion by employment type",
        empty: "No employment type data for this date range.",
        dimension: "Employment",
      },
      byCompany: {
        title: "Top companies",
        empty: "No company data for this date range.",
        dimension: "Company",
      },
      interviewStages: {
        title: "Interview stages",
        empty: "No interview stages in this date range.",
        stage: "Stage",
        count: "Apps",
        passRate: "Pass rate",
        passedTitle: "Passed {label}",
        passedDescription:
          "{numerator} of {denominator} decided stages passed.",
      },
      interviewFormats: {
        title: "Interview formats",
        empty: "No interview format data in this date range.",
        rowAria: "{label}: {count} applications",
        inspectTitle: "{label} interviews",
      },
      roleWorkplace: {
        title: "Applications by role and workplace type",
        empty: "No role or workplace data in this date range.",
        role: "Role",
        workplace: "Workplace",
        count: "Count",
        rowAria: "{count} applications for {role}, {workplace}",
        inspectTitle: "{role} · {workplace}",
        showingTop: "Showing top {shown} of {total} role/workplace combinations.",
      },
    },
    rejections: {
      applicationReview: {
        label: "Application review",
        description: "Rejected before any interview stage was recorded.",
      },
      interviewStage: {
        label: "Interview stage",
        description: "Rejected during or after an interview stage.",
      },
      afterInterview: {
        label: "After interview",
        description: "Rejected after passing at least one interview stage.",
      },
    },
    drawer: {
      applicationOne: "{count} application",
      applicationMany: "{count} applications",
      closeAria: "Close application list",
      empty: "No applications match this metric in the selected date range.",
    },
    errors: {
      loadFailed: "Couldn't load analytics",
      loadFailedDescription:
        "Something went wrong while loading your analytics.",
    },
    unknownSource: "Unknown",
    untitledRole: "Untitled role",
  },
  time: {
    justNow: "Just now",
    startingNow: "Starting now",
    inOneMinute: "In 1 minute",
    inMinutes: "In {count} minutes",
    oneMinuteAgo: "1 minute ago",
    minutesAgo: "{count} minutes ago",
    inOneHour: "In 1 hour",
    inHours: "In {count} hours",
    oneHourAgo: "1 hour ago",
    hoursAgo: "{count} hours ago",
    tomorrow: "Tomorrow",
    inDays: "In {count} days",
    yesterday: "Yesterday",
    daysAgo: "{count} days ago",
  },
  auth: {
    signIn: "Sign in",
    signInDescription:
      "Your applications, interviews, and reminders in one place.",
    signUpTitle: "Create your account",
    signUpDescription:
      "Start tracking applications, interviews, and your job search pipeline.",
    noAccount: "Don't have an account?",
    createOneFree: "Create one free",
    hasAccount: "Already have an account?",
    signInLink: "Sign in",
    signInWithGoogle: "Sign in with Google",
    signUpWithGoogle: "Sign up with Google",
    signInWithGitHub: "Sign in with GitHub",
    signUpWithGitHub: "Sign up with GitHub",
    googleTermsPrefix: "By continuing, you agree to our",
    termsOfService: "terms of service",
    and: "and",
    privacyPolicy: "privacy policy",
    errors: {
      googleSignInFailed: "Could not start Google sign-in. Please try again.",
      githubSignInFailed: "Could not start GitHub sign-in. Please try again.",
    },
  },
  landing: {
    meta: {
      title: "Jobmetry. Tools that keep every application moving",
      description:
        "Applications, interviews, reminders, plus a CV you can share as a link. Built so each apply keeps moving.",
    },
    hero: {
      title: "Tools that keep every application moving",
      description:
        "Applications, interviews, reminders, plus a CV you can share as a link. Built so each apply keeps moving.",
      getStarted: "Try it free",
      signIn: "Sign in",
    },
    showcases: {
      calendar: {
        title: "Interviews and follow ups? You won't miss them",
      },
      analytics: {
        title: "See what's actually working",
      },
    },
    header: {
      signIn: "Sign in",
      getStarted: "Register",
      blog: "Blog",
      language: "Language",
    },
    features: {
      title: "What you need to apply with a system",
      dashboard: {
        title: "Dashboard at a glance",
        description:
          "Sign in and instantly see active apps, interviews this week, and overdue reminders.",
      },
      pipeline: {
        title: "Pipeline",
        description: "Wishlist to offer, board or table, in one view.",
      },
      cv: {
        title: "CV & share link",
        description: "Write once, send recruiters a clean link.",
      },
      calendar: {
        title: "Calendar",
        description: "Interviews and reminders on one calendar.",
      },
      analytics: {
        title: "Analytics",
        description: "Response rates and weekly activity at a glance.",
      },
    },
    faq: {
      nav: "FAQ",
      title: "Questions before you start tracking",
      what: {
        question: "What does Jobmetry track?",
        answer:
          "Applications from wishlist to offer, interviews and follow-up reminders on a calendar, a CV you can share as a link, and response rates so you can see which channels actually reply.",
      },
      free: {
        question: "Is it free?",
        answer:
          "Yes. Sign up, add your first application, and use the pipeline, CV, calendar, and analytics on a free account. If we ever charge, pricing will be shown before anything is billed.",
      },
      who: {
        question: "Is this for recruiters?",
        answer:
          "No. Jobmetry is for people applying to jobs. It is not an ATS for hiring teams.",
      },
      cv: {
        question: "Can I send recruiters a CV link instead of a PDF?",
        answer:
          "Yes. Write the CV in the editor, turn on sharing, and send one URL. You can export a PDF too, and you can turn the public link off whenever you want.",
      },
      import: {
        question: "Can I import applications I already have?",
        answer:
          "Yes. Download the CSV template, fill in your roles, and import. You can also add several applications at once from the bulk add screen.",
      },
      data: {
        question: "What if I want my data gone?",
        answer:
          "Your notes, applications, and CVs stay on your account. Delete the account from Settings → Account, or email support@jobmetry.com. We do not sell your job search to employers.",
      },
    },
    testimonials: {
      title: "Built for the messy middle of a job hunt",
      listLabel: "Reviews from people using Jobmetry",
      ratingAria: "5 out of 5 stars",
      review1: {
        topic: "Pipeline",
        quote:
          "the pipeline is the part i actually use daily. wishlist to offer, all in one view. i always know what to push next.",
        name: "Andriansyah Ramadhan",
      },
      review2: {
        topic: "Calendar",
        quote:
          "interview calendar + reminders are what sold me. schedule goes in, ping shows up, i barely miss a call now.",
        name: "Alvin Reyvaldo",
      },
      review3: {
        topic: "Dashboard",
        quote:
          "dashboard keeps it simple: active apps, interviews this week, overdue reminders. open it in the morning and you know what to do.",
        name: "Jessa Ardhitya",
      },
      review4: {
        topic: "CV link",
        quote:
          "cv share link is underrated. recruiter asks for my resume, i send one url. no more digging for the latest pdf.",
        name: "Farhan Pratama",
      },
      review5: {
        topic: "Analytics",
        quote:
          "finally i can see which applications actually get replies. response rate is just sitting there. no more guessing.",
        name: "Nadia Kusuma",
      },
      review6: {
        topic: "Follow-up",
        quote:
          "follow-up templates saved me so much time. used to stare at a blank email for 20 minutes. now i tweak and send.",
        name: "Dimas Wijaya",
      },
    },
    cta: {
      title: "Ready to apply with a system?",
      createAccount: "Create free account",
    },
    cvPage: {
      title: "Build a CV you can share as a link",
      previewShareUrl: "jobmetry.app/r/k8m2n4px",
      moments: {
        writeTitle: "Write",
        writeDescription:
          "Select a bullet, then format it. Experience, education, and skills live in one document.",
        shareTitle: "Share",
        shareDescription:
          "Send recruiters a public link. Turn it off whenever you want.",
      },
    },
    pph21Page: {
      kicker: "PP 58/2023 · TER monthly",
      title: "PPh 21 calculator",
      description:
        "The figure on an offer letter is not what hits your account. Enter base salary, allowances, and bonus. The payslip shows PPh 21 TER, BPJS, and take-home pay.",
      incomeLegend: "Income this month",
      baseSalary: "Base salary",
      fixedAllowance: "Fixed allowance",
      fixedAllowanceHint:
        "Monthly items such as transport or position allowance. Counted in the BPJS wage base.",
      bonus: "Bonus / THR this month",
      bonusHint:
        "Raised this month only. Taxed in the TER bruto, not added to the BPJS wage.",
      statusLegend: "Tax and BPJS",
      ptkp: "PTKP status",
      taxScheme: "Tax scheme",
      taxSchemeGross: "Gross — tax withheld from the employee",
      taxSchemeGrossHint:
        "Most offer letters. PPh 21 is deducted from cash income.",
      taxSchemeGrossUp: "Company-paid tax (gross-up)",
      taxSchemeGrossUpHint:
        "The company adds a tax allowance so PPh 21 is not taken from your cash.",
      hasNpwp: "Has NPWP / registered NIK",
      hasNpwpHint:
        "Without NPWP, withholding is 20% higher than the TER amount.",
      bpjsEnrolled: "Enrolled in BPJS as a salaried worker",
      bpjsEnrolledHint:
        "Employee share: JHT 2%, JP 1% (cap {jpCap}), Kesehatan 1% (cap {kesehatanCap}).",
      jkkLevel: "JKK risk class (employer)",
      jkk: {
        very_low: "Very low (0.24%) — typical office work",
        low: "Low (0.54%)",
        medium: "Medium (0.89%)",
        high: "High (1.27%)",
        very_high: "Very high (1.74%)",
      },
      ptkpStatus: {
        "TK/0": "Single, no dependents",
        "TK/1": "Single, 1 dependent",
        "TK/2": "Single, 2 dependents",
        "TK/3": "Single, 3 dependents",
        "K/0": "Married, no dependents",
        "K/1": "Married, 1 dependent",
        "K/2": "Married, 2 dependents",
        "K/3": "Married, 3 dependents",
      },
      slipLabel: "Simulated payslip",
      takeHomePay: "Take-home pay",
      companyCost: "Company cost {amount}",
      incomeSection: "Income",
      cashIncome: "Cash income",
      deductionSection: "Employee deductions",
      slipJht: "BPJS JHT 2%",
      slipJp: "BPJS JP 1%",
      slipKesehatan: "BPJS Kesehatan 1%",
      slipPph: "PPh 21 — TER {category} ({rate})",
      totalDeductions: "Total deductions",
      taxSection: "Tax base",
      taxableCash: "Taxable cash income",
      taxableAdditions: "Employer JKK, JKM, Kesehatan",
      taxAllowance: "Tax allowance",
      taxableBruto: "Taxable bruto",
      disclaimer:
        "Estimate for a permanent employee in a regular month (January–November) using TER under PP 58/2023. December uses the annual Pasal 17 calculation. A company slip can differ because of UMP floors, overtime, or payroll policy.",
      guideTitle: "What the take-home figure is built from",
      guideIntro:
        "Same TER tables as the slip above. Regular month, NPWP, BPJS as a salaried worker, office JKK 0.24%, tax withheld from the employee.",
      examplesTitle: "If the offer letter says this",
      examplesCaption: "Base salary only. No allowance, no bonus.",
      examplesTakeHome: "Take-home",
      examplesTer: "TER {category} {rate}",
      thrTitle: "THR in the same month is a different bracket",
      thrDescription:
        "On {base} (TK/0), TER is {regularRate} and take-home is {regularTakeHome}. Add THR of {base} and TER becomes {thrRate}, take-home {thrTakeHome}. The rate is on this month's bruto. December then true-ups the year under Pasal 17.",
      ptkpTitle: "PTKP status and TER category",
      ptkpDescription:
        "PP 58/2023 groups PTKP statuses into three monthly tables. Pick the status you will report to payroll. The category follows from that.",
      ptkpColumnStatus: "Status",
      ptkpColumnAnnual: "PTKP / year",
      ptkpColumnTer: "TER",
      brutoTitle: "Taxable bruto is larger than cash",
      brutoCash:
        "Cash income is base salary, fixed allowance, and this month's bonus or THR.",
      brutoAdded:
        "Added to the TER base (PMK 168/2023): employer JKK, JKM 0.3%, and Kesehatan 4%.",
      brutoNotAdded: "Not added: employer JHT 3.7% and JP 2%.",
      brutoEmployee:
        "Your Kesehatan 1% leaves the account but does not reduce the TER base. JHT 2% and JP 1% cut take-home now, and only become deductions in the December Pasal 17 calculation.",
      decemberNote:
        "This calculator is January–November. In December, or in your last month, payroll recalculates the year: annual bruto minus occupational cost (5%, cap Rp 6.000.000), deductible employee JHT and JP, and PTKP, then Pasal 17. The difference against eleven months of TER is settled on that slip.",
      sourcesLabel: "Sources",
      source: {
        djp: "DJP explainer on TER",
        pp: "PP 58/2023",
        pmk: "PMK 168/2023",
      },
      faqTitle: "Questions about PPh 21 and take-home pay",
      faq: {
        bruteVsTakeHome: {
          question: "What is the difference between bruto salary and take-home pay?",
          answer:
            "Bruto is cash before deductions: base salary, allowances, overtime, bonus, THR. Take-home pay is what remains after PPh 21, the employee BPJS share, and any other company deductions.",
        },
        allowanceTaxed: {
          question: "Are allowances and bonuses subject to PPh 21?",
          answer:
            "Usually yes. TER is applied to this month's taxable bruto, which can include allowances, bonus, commission, and THR. Fixed allowances are also typically part of the BPJS wage; irregular bonus/THR usually is not.",
        },
        thrMonth: {
          question: "Why is the tax cut larger in a THR month?",
          answer:
            "TER uses this month's bruto. THR raises that bruto, so you can move into a higher TER bracket for that month only. December then true-up the year against Pasal 17.",
        },
        bpjsSplit: {
          question: "Is all of BPJS taken from the employee?",
          answer:
            "No. The employee typically pays JHT 2%, JP 1%, and Kesehatan 1%. The company pays JHT 3.7%, JP 2%, Kesehatan 4%, plus JKK and JKM. JKK, JKM, and the company Kesehatan share are added to the PPh 21 bruto.",
        },
        terVsDecember: {
          question: "Does this calculator cover December?",
          answer:
            "No. It uses monthly TER for January–November. In December, or when you leave the company, payroll recalculates annual income minus occupational costs, pension contributions, and PTKP, then applies Pasal 17 and credits tax already withheld.",
        },
        npwp: {
          question: "What if I do not have an NPWP?",
          answer:
            "Withholding is 20% higher than the TER amount. Registering an NPWP or a tax NIK removes that surcharge on future payslips.",
        },
        matchesSlip: {
          question: "Will this match my company payslip?",
          answer:
            "Treat it as an estimate. Companies differ on BPJS wage bases, UMP floors, overtime, loans, and whether tax is gross or company-paid. Use it to read an offer, then confirm against the actual slip.",
        },
        trackOffer: {
          question: "What should I do after I know take-home pay?",
          answer:
            "If you are comparing offers, save each role in Jobmetry with the salary range and the next interview. The calculator tells you the number. The pipeline tells you which conversation is still alive.",
        },
      },
      ctaTitle: "The offer is a number. Track the rest of the search",
      meta: {
        title: "PPh 21 & take-home pay calculator",
        description:
          "Calculate Indonesian take-home pay from base salary, allowances, BPJS, and PPh 21 TER (PP 58/2023). Free, no sign-up.",
      },
    },
    previews: {
      table: {
        next: {
          panelInterview: "Panel interview · Thu",
          recruiterCall: "Recruiter call · Wed",
          respondByFri: "Respond by Fri",
          followUpMon: "Follow up · Mon",
        },
      },
      calendar: {
        phoneScreenAccenture: "Phone screen · Accenture",
        panelSiloam: "Panel interview · Siloam",
        prepIkea: "Prep notes: IKEA",
        hiringRuangguru: "Hiring manager · Ruangguru",
        offerSiloam: "Respond to offer · Siloam",
        cultureMandiri: "Culture fit · Bank Mandiri",
      },
      analytics: {
        ofApplications: "{numerator} of {denominator} applications",
        ofResponses: "{numerator} of {denominator} responses",
        ofInterviews: "{numerator} of {denominator} interviews",
      },
    },
    footer: {
      tagline: "Tools that keep every application moving.",
      copyright: "© {yearRange} Jobmetry. All rights reserved.",
      madeWith: "Made with love by",
      terms: "Terms of Service",
      privacy: "Privacy Policy",
      signIn: "Sign in",
      createAccount: "Create account",
      buatCv: "CV",
      pph21: "PPh 21",
      product: "Product",
      account: "Account",
      legal: "Legal",
    },
  },
  dashboard: {
    statusDescription: "Status: {status}",
    noUpdates: "No updates in {days} days ({status}).",
    summary: {
      withAttention:
        "{interviews} upcoming interviews · {attention} items need attention",
      withInterviews: "{count} upcoming interviews",
    },
    insights: {
      noResponse: "No response",
      needsFollowup: "Follow up",
      interviewPrep: "Interview prep",
      stale: "Stale",
    },
    panels: {
      nextInterview: "Next interview",
      nextInterviewEmptyDescription:
        "Add a stage on an application. The soonest one will show up here.",
      needsAttention: "Needs attention",
      allClear: "No overdue reminders or follow-ups.",
      upcomingInterviews: "Coming up",
      recentActivity: "Recent activity",
      stageBreakdown: "Pipeline",
      stageBreakdownEmpty: "Add applications to see stage breakdown.",
      weeklyActivity: "This week",
      weeklyActivityEmpty: "No submissions recorded this week.",
      noInterviews: "No interviews scheduled yet.",
      noMoreInterviews: "No other interviews scheduled.",
      noActivity: "Activity will appear as you track applications.",
      unscheduled: "Not scheduled",
      prepare: "Prepare",
      viewApplication: "View application",
      viewCalendar: "View calendar",
      allApplications: "All applications",
      followUpFor: "{position} follow up",
      totalApplications: "{count} total applications",
      weeklySubmissions: "{count} submissions in the last 7 days",
      addFirstApplication: "Add your first application",
      addFirstApplicationAria: "Add your first application",
    },
    stats: {
      activeApplications: {
        label: "Active apps",
        hint: "In your current pipeline",
      },
      submittedThisWeek: {
        label: "This week",
        hint: "Since Monday",
      },
      activeInterviews: {
        label: "Interviews",
        hint: "Scheduled or in progress",
      },
      offers: {
        label: "Offers",
        hint: "Pending or accepted",
      },
      rejections: {
        label: "Rejections",
        hint: "Including ghosted roles",
      },
      overdueFollowUps: {
        label: "Overdue",
        hint: "Reminders past due",
      },
    },
    overview: {
      viewApplications: "View applications",
      viewCalendar: "View calendar",
      statAria: "{label}: {value}. {hint}",
    },
  },
  admin: {
    errors: {
      loadFailed: "Couldn't load admin metrics",
      loadFailedDescription:
        "Something went wrong while loading product usage.",
      forbidden: "You don't have access to admin.",
    },
    summary: "{users} accounts on Jobmetry",
    stats: {
      weeklyActiveUsers: {
        label: "Weekly active users",
        hint: "Signed in during the last 7 days",
      },
      monthlyActiveUsers: {
        label: "Monthly active users",
        hint: "Signed in during the last 30 days",
      },
      monthlyApplications: {
        label: "Monthly applications",
        hint: "Created this calendar month",
      },
      usersWithApplications: {
        label: "Users with applications",
        hint: "{count} of {users} accounts have logged at least one role",
      },
      totalApplications: {
        label: "Applications logged",
        hint: "Across every account",
      },
    },
    statAria: "{label}: {value}. {hint}",
    recentActivity: {
      title: "Recent activity",
      empty: "No sign-ins or applications yet.",
      account: "Account",
      applications: "Applications",
      lastSignedIn: "Last signed in",
      lastApplication: "Last application",
      neverSignedIn: "Never signed in",
      noApplications: "None",
      noEmail: "No email",
      footer: "Most recent sign-in or application, up to 20 accounts.",
    },
    applicationsByMonth: {
      title: "Applications by month",
      empty: "No applications have been logged yet.",
      footer: "{count} applications across the last 8 months",
    },
  },
  prep: {
    english: "English",
    bahasa: "Bahasa Indonesia",
    languageTabs: "Language",
    addQuestion: "Add question",
    addFromTemplate: "Add from template",
    useTemplate: "Use answer template",
    useTemplateConfirmTitle: "Replace your answer?",
    useTemplateConfirmDescription:
      "This will overwrite your current English and Bahasa answers with the template outline.",
    questionLabel: "Question",
    answerLabel: "Your answer",
    questionPlaceholder: "e.g. Tell me about yourself",
    answerPlaceholder: "Write your reusable answer here…",
    untitledQuestion: "Untitled question",
    save: "Save",
    saving: "Saving…",
    saved: "Saved",
    unsaved: "Unsaved",
    discard: "Discard",
    delete: "Delete",
    deleteConfirmTitle: "Delete this question?",
    deleteConfirmDescription:
      "This question and answer will be removed from your bank.",
    toast: {
      created: "Question added",
      createdDescription: "Start writing your answer in English or Bahasa.",
      updated: "Answer saved",
      updatedDescription: "Your changes have been saved.",
      deleted: "Question deleted",
      genericError: "Something went wrong. Please try again.",
    },
    empty: "Empty",
    hasAnswer: "Ready",
    progressSummary: "{ready} of {total} ready",
    filterLabel: "Filter by status",
    filterAll: "All",
    filterReady: "Ready",
    filterEmpty: "Empty",
    searchPlaceholder: "Search questions or answers…",
    searchAria: "Search answer bank",
    noMatchesTitle: "No matching questions",
    noMatchesDescription: "Try a different search or clear your filters.",
    clearFilters: "Clear filters",
    loadErrorTitle: "Couldn't load answer bank",
    loadErrorDescription:
      "Something went wrong while loading your answers.",
    templatePickerTitle: "Choose a template",
    templatePickerDescription:
      "Common interview questions with starter outlines in English and Bahasa.",
    categories: {
      introduction: "Introduction",
      motivation: "Motivation",
      behavioral: "Behavioral",
      compensation: "Compensation",
    },
    questions: {
      tell_me_about_yourself: {
        title: "Tell me about yourself",
        hint: "2–3 minute pitch: present role → relevant highlights → why this opportunity",
        templateEn:
          "I'm currently a [role] at [company], where I [key responsibility].\n\nPreviously, I [relevant experience or achievement with a metric].\n\nI'm excited about this role because [connection to the team, product, or mission].",
        templateId:
          "Saat ini saya bekerja sebagai [peran] di [perusahaan], di mana saya [tanggung jawab utama].\n\nSebelumnya, saya [pengalaman atau pencapaian relevan dengan angka].\n\nSaya tertarik dengan peran ini karena [koneksi ke tim, produk, atau misi].",
      },
      why_leaving: {
        title: "Why are you leaving?",
        hint: "Stay positive — focus on growth, not complaints",
        templateEn:
          "I've learned a lot in my current role, especially around [skill or domain].\n\nI'm now looking for [specific growth area] that aligns better with where I want to take my career.\n\nThis move is about [forward-looking reason], not dissatisfaction with my current team.",
        templateId:
          "Saya banyak belajar di peran saat ini, terutama di bidang [keahlian atau domain].\n\nSekarang saya mencari [area pertumbuhan spesifik] yang lebih selaras dengan arah karier saya.\n\nKeputusan ini tentang [alasan ke depan], bukan ketidakpuasan terhadap tim saya saat ini.",
      },
      why_this_company: {
        title: "Why this company?",
        hint: "Show you've done your research — mission, product, culture, or team",
        templateEn:
          "What stood out to me about [company] is [specific product, mission, or market position].\n\nThe [team / role / problem space] matches my background in [relevant experience].\n\nI'm especially drawn to [values, culture, or recent news] and how I could contribute to [concrete impact].",
        templateId:
          "Yang menonjol bagi saya tentang [perusahaan] adalah [produk, misi, atau posisi pasar spesifik].\n\n[Tim / peran / ruang masalah] ini cocok dengan latar belakang saya di [pengalaman relevan].\n\nSaya tertarik pada [nilai, budaya, atau berita terbaru] dan bagaimana saya bisa berkontribusi pada [dampak konkret].",
      },
      greatest_achievement: {
        title: "Greatest achievement",
        hint: "Use STAR: Situation, Task, Action, Result — include a number if you can",
        templateEn:
          "Situation: [context and stakes]\nTask: [your responsibility]\nAction: [what you did specifically]\nResult: [outcome with metric, e.g. reduced time by 30%, grew revenue by $X]",
        templateId:
          "Situation: [konteks dan taruhannya]\nTask: [tanggung jawab Anda]\nAction: [apa yang Anda lakukan secara spesifik]\nResult: [hasil dengan metrik, mis. mengurangi waktu 30%, meningkatkan pendapatan $X]",
      },
      conflict_at_work: {
        title: "Conflict at work",
        hint: "Show professionalism — disagree, listen, resolve, learn",
        templateEn:
          "Situation: [disagreement with colleague or stakeholder on approach]\nTask: [need to deliver despite different views]\nAction: [how you listened, found common ground, and proposed a path forward]\nResult: [resolution and what you learned about collaboration]",
        templateId:
          "Situation: [perbedaan pendapat dengan rekan atau pemangku kepentingan]\nTask: [perlu menyelesaikan meski pandangan berbeda]\nAction: [cara Anda mendengarkan, mencari titik temu, dan mengusulkan jalan keluar]\nResult: [resolusi dan pelajaran tentang kolaborasi]",
      },
      leadership_story: {
        title: "Leadership story",
        hint: "Leadership without a title counts — influence, initiative, mentoring",
        templateEn:
          "Situation: [team challenge or gap in ownership]\nTask: [what needed to happen and why you stepped up]\nAction: [how you aligned people, set direction, or unblocked the team]\nResult: [team or project outcome, and how others benefited]",
        templateId:
          "Situation: [tantangan tim atau kekosongan kepemilikan]\nTask: [apa yang perlu terjadi dan mengapa Anda maju]\nAction: [cara Anda menyelaraskan orang, menetapkan arah, atau membuka jalan tim]\nResult: [hasil tim atau proyek, dan manfaat bagi orang lain]",
      },
      failure_story: {
        title: "Failure story",
        hint: "Own it honestly — what happened, what you learned, what changed",
        templateEn:
          "Situation: [project or decision that didn't go as planned]\nWhat went wrong: [your part in it — no blaming others]\nWhat I learned: [specific lesson]\nWhat I do differently now: [concrete behavior change]",
        templateId:
          "Situation: [proyek atau keputusan yang tidak berjalan sesuai rencana]\nYang salah: [bagian Anda — tanpa menyalahkan orang lain]\nYang saya pelajari: [pelajaran spesifik]\nYang saya lakukan berbeda sekarang: [perubahan perilaku konkret]",
      },
      salary_expectation: {
        title: "Salary expectation",
        hint: "Give a researched range; mention flexibility on total compensation",
        templateEn:
          "Based on my research for this role, level, and location, I'm targeting a base salary in the range of [X–Y] [currency].\n\nI'm open to discussing the full package — equity, bonus, benefits — depending on the overall offer.\n\nI'm most focused on finding the right fit, and I'm confident we can align on fair compensation.",
        templateId:
          "Berdasarkan riset saya untuk peran, level, dan lokasi ini, saya menargetkan gaji pokok dalam rentang [X–Y] [mata uang].\n\nSaya terbuka membahas paket lengkap — ekuitas, bonus, tunjangan — tergantung penawaran keseluruhan.\n\nFokus utama saya menemukan kecocokan yang tepat, dan saya yakin kita bisa menyepakati kompensasi yang adil.",
      },
    },
  },
  interviewPrep: {
    title: "Interview prep",
    backToApplication: "Back to application",
    openAnswerBank: "Open answer bank",
    editInAnswerBank: "Edit in answer bank",
    addFromTemplate: "Add from template",
    noAnswerYet: "No answer saved yet.",
    progress: "{done} of {total} complete",
    notScheduled: "Not scheduled",
    startingNow: "Starting now",
    startingSoon: "Starting soon",
    past: "Interview passed",
    joinMeeting: "Join meeting",
    viewJobPosting: "View job posting",
    countdownLabel: "Time until interview",
    jobRequirementsEmptyTitle: "No job description yet",
    jobRequirementsEmptyDescription:
      "Add key requirements from the posting so you can prep against them.",
    addJobDescription: "Add job description",
    addItem: "Add item",
    removeItem: "Remove",
    itemPlaceholder: "Add a new item…",
    companyResearchPlaceholder:
      "What does the company do? Recent news, culture, products, why you're interested…",
    stageIntroPlaceholder:
      "Optional: a short note tailored to this role and company…",
    sections: {
      companySummary: "Company summary",
      jobRequirements: "Job requirements",
      personalIntro: "Personal introduction",
      starStories: "STAR stories",
      possibleQuestions: "Possible questions",
      questionsToAsk: "Questions to ask interviewer",
      technicalTopics: "Role-specific prep",
      checklist: "Checklist",
    },
    practiced: "Practiced",
    markPracticed: "Mark as practiced",
    defaultChecklist: {
      review_job_description: "Review job description",
      research_company: "Research company",
      prepare_questions: "Prepare questions to ask",
      review_star_stories: "Review STAR stories",
      test_meeting_link: "Test meeting link and setup",
      review_intro: "Practice personal introduction",
    },
    defaultQuestionsToAsk: {
      role_day_to_day: "What does a typical day in this role look like?",
      team_structure: "How is the team structured?",
      hiring_timeline: "What are the next steps and timeline?",
      team_success: "How do you measure success for this team?",
      role_challenges: "What are the biggest challenges in this role?",
      management_style: "How would you describe your management style?",
      tech_stack: "What tools and systems does the team use?",
      team_practices: "How does the team collaborate and work day to day?",
      onboarding: "What does onboarding look like?",
      interview_format: "What should I expect in this interview format?",
      evaluation_criteria: "How are candidates evaluated in this round?",
      architecture: "How is the team or department organized?",
      scale_challenges: "What are the main challenges the team is facing?",
      team_culture: "How would you describe the team culture?",
      collaboration: "How do teams collaborate across functions?",
      growth_opportunities: "What growth opportunities exist on this team?",
      decision_timeline: "When do you expect to make a decision?",
      team_priorities: "What are the team's top priorities this quarter?",
      compensation_structure: "How is compensation structured?",
      benefits: "Can you walk me through benefits and perks?",
      start_date: "What is the expected start date?",
    },
    defaultTechnicalTopics: {
      review_fundamentals: "Review core fundamentals for this role",
      practice_coding: "Practice role-specific exercises or scenarios",
      system_design: "Prepare for case studies or work samples",
    },
    toast: {
      genericError: "Something went wrong. Please try again.",
    },
  },
  cv: {
    create: "New CV",
    untitled: "Untitled CV",
    backToList: "Back to CVs",
    delete: "Delete",
    deleteConfirmTitle: "Delete this CV?",
    deleteConfirmDescription:
      "This CV will be permanently removed. This cannot be undone.",
    emptyPreview: "Empty document",
    pageLabel: "Page {page} of {total}",
    pageCount: "{count} pages",
    updatedAt: "Updated {date}",
    addExperience: "Add role",
    addEducation: "Add school",
    removeExperience: "Remove role",
    removeEducation: "Remove school",
    loadErrorTitle: "Couldn't load CVs",
    loadErrorDescription: "Something went wrong while loading your documents.",
    notFoundTitle: "CV not found",
    notFoundDescription: "This document may have been deleted.",
    templatePickerTitle: "Choose a template",
    templatePickerDescription: "Pick a format to start from. Everything is editable.",
    templateCategories: {
      classic: "Classic",
      ats: "ATS-friendly",
      flexible: "Flexible",
      simple: "Simple",
    },
    templates: {
      harvard: {
        title: "Harvard",
        description:
          "Education-first layout with action-verb bullets. Clean serif style used in consulting and finance recruiting.",
        bestFor: "Students, early career, consulting, finance",
      },
      chronological: {
        title: "Chronological",
        description:
          "Experience-first reverse chronology with a short summary. The format recruiters and ATS expect most often.",
        bestFor: "Steady career history, most corporate roles",
      },
      hybrid: {
        title: "Hybrid",
        description:
          "Skills and competencies up front, then dated experience. Balances transferable strengths with a clear timeline.",
        bestFor: "Career changers, tech, mixed backgrounds",
      },
      minimal: {
        title: "Minimal",
        description:
          "Sparse one-page structure with only the essential sections and short prompts.",
        bestFor: "Clean slate with light guidance",
      },
      blank: {
        title: "Blank",
        description:
          "Name and contact only. Build your own sections from scratch.",
        bestFor: "Build your own structure",
      },
    },
    editor: {
      placeholder: "Start typing…",
    },
    toolbar: {
      undo: "Undo",
      redo: "Redo",
      style: "Text style",
      normalText: "Normal text",
      title: "Title",
      heading: "Heading",
      subheading: "Subheading",
      font: "Font",
      fontSize: "Font size",
      bold: "Bold",
      italic: "Italic",
      underline: "Underline",
      strikethrough: "Strikethrough",
      textColor: "Text color",
      highlight: "Highlight",
      link: "Insert link",
      linkPrompt: "Enter link URL",
      alignLeft: "Align left",
      alignCenter: "Align center",
      alignRight: "Align right",
      bulletList: "Bulleted list",
      numberedList: "Numbered list",
    },
    saveStatus: {
      saving: "Saving…",
      saved: "Saved",
      unsaved: "Editing…",
      error: "Couldn't save",
    },
    exportPdf: "Export PDF",
    share: {
      button: "Share",
      title: "Share CV",
      description:
        "Create a public link so recruiters can view this CV without signing in.",
      descriptionActive:
        "Anyone with this link can view a read-only copy of your CV.",
      enable: "Create share link",
      disable: "Turn off sharing",
      copy: "Copy",
      copied: "Copied",
      poweredBy: "Shared via {name}",
      ctaTitle: "Build your CV with {name}",
      ctaDescription:
        "Write once, share a link with recruiters, and track every application in one place.",
      ctaLabel: "Create free account",
      notFoundTitle: "CV not found",
      notFoundDescription:
        "This link may have been turned off or never existed.",
      goHome: "Go home",
    },
    sections: {
      summary: "Summary",
      education: "Education",
      experience: "Experience",
      leadership: "Leadership & Activities",
      skills: "Skills",
    },
    fields: {
      title: "Document title",
      fullName: "Full name",
      headline: "Headline",
      email: "Email",
      phone: "Phone",
      location: "Location",
      website: "Website",
      summary: "Professional summary",
      jobTitle: "Job title",
      company: "Company",
      jobLocation: "Job location",
      startDate: "Start date",
      endDate: "End date",
      jobDescription: "Role description",
      school: "School",
      degree: "Degree",
      eduLocation: "School location",
      eduDescription: "Education details",
      skills: "Skills",
    },
    placeholders: {
      fullName: "Your name",
      headline: "Product designer · Frontend engineer",
      email: "you@email.com",
      phone: "+62 812 0000 0000",
      location: "Jakarta, Indonesia",
      website: "portfolio.com",
      summary:
        "Write a short summary of your experience, strengths, and what you’re looking for.",
      jobTitle: "Role title",
      company: "Company name",
      jobLocation: "City / Remote",
      startDate: "Jan 2022",
      endDate: "Present",
      jobDescription:
        "Describe what you owned, impact you made, and tools you used.",
      school: "University or school",
      degree: "Degree · Major",
      eduLocation: "City",
      eduDescription: "Notable coursework, honors, or activities.",
      skills: "TypeScript, React, Product design, SQL…",
    },
    toast: {
      created: "CV created",
      createdDescription:
        "Use the toolbar to format text — changes save automatically.",
      deleted: "CV deleted",
      genericError: "Something went wrong. Please try again.",
      exportFailed: "Couldn't export PDF",
      exportFailedDescription: "Try again in a moment.",
      exportPopupBlocked:
        "Allow pop-ups for this site, then try Export PDF again.",
      shareEnabled: "Share link ready",
      shareEnabledDescription: "Copy the link and send it to recruiters.",
      shareDisabled: "Sharing turned off",
    },
  },
  publicProfile: {
    poweredBy: "Shared via {name}",
    experience: "Experience",
    education: "Education",
    skills: "Skills",
    viewCv: "View CV",
    ctaTitle: "Track your job search with {name}",
    ctaDescription:
      "Build a public profile, share your CV, and keep every application in one place.",
    ctaLabel: "Create free account",
    notFoundTitle: "Profile not found",
    notFoundDescription:
      "This profile may be private, unpublished, or never existed.",
    goHome: "Go home",
  },
} as const;

type Stringified<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Stringified<U>[]
    : T extends object
      ? { [K in keyof T]: Stringified<T[K]> }
      : never;

export type Messages = Stringified<typeof en>;
