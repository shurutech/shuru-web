"use client";

import { useState, useEffect } from "react";
import styles from "./index.module.css";
import Card from "../cards";
import { Filter, X } from "lucide-react";

type Job = {
  id: string;
  client_name: string | null;
  posting_title: string | null;
  designation: string | null;
  city: string | null;
  work_experience: string | null;
  job_type: string | null;
  state: string | null;
  country: string | null;
  job_opening_name: string | null;
};

// API Response type for new simplified API
type ApiResponse = {
  data: Job[];
  success: boolean;
  message?: string;
};

const JobListings = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(false);

  // Filter states
  const [selectedExperience, setSelectedExperience] = useState<string[]>([]);
  const [selectedDomains, setSelectedDomains] = useState<string[]>([]);
  const [showExperienceFilter, setShowExperienceFilter] = useState(false);
  const [showDomainFilter, setShowDomainFilter] = useState(false);

  // Filter options - will be populated dynamically from API data
  const [experienceOptions, setExperienceOptions] = useState<string[]>([]);
  const [domainOptions, setDomainOptions] = useState<string[]>([]);

  // Fetch jobs from external API
  const fetchJobsFromApi = async (): Promise<ApiResponse> => {
    try {
      const res = await fetch("/api/careers");
      if (!res.ok) {
        return {
          data: [],
          success: false,
          message: `Failed to fetch jobs: ${res.status}`,
        };
      }
      const data = await res.json();
      return data;
    } catch (error) {
      return { data: [], success: false, message: String(error) };
    }
  };

  // Fetch jobs on component mount
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        setApiError(false);

        const apiResponse = await fetchJobsFromApi();
        const jobs: Job[] = apiResponse?.data || [];

        if (!apiResponse.success || !jobs.length) {
          setApiError(true);
          return;
        }

        setJobs(jobs);
        setFilteredJobs(jobs);

        // Extract unique filter options from the data
        const uniqueExperience = [
          ...new Set(
            jobs
              .map((job) => job.work_experience)
              .filter((exp): exp is string => !!exp)
          ),
        ];
        const uniqueDomains = [
          ...new Set(
            jobs.map((job) => job.client_name).filter((d): d is string => !!d)
          ),
        ];

        setExperienceOptions(uniqueExperience.sort());
        setDomainOptions(uniqueDomains.sort());
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (err) {
        setApiError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // Filter jobs based on selected filters
  useEffect(() => {
    let filtered = jobs;

    if (selectedExperience.length > 0) {
      filtered = filtered.filter(
        (job) =>
          job.work_experience !== null &&
          selectedExperience.includes(job.work_experience)
      );
    }

    if (selectedDomains.length > 0) {
      filtered = filtered.filter(
        (job) =>
          job.client_name !== null && selectedDomains.includes(job.client_name)
      );
    }

    setFilteredJobs(filtered);
  }, [jobs, selectedExperience, selectedDomains]);

  // Handle filter selection
  const handleExperienceChange = (experience: string) => {
    setSelectedExperience((prev) =>
      prev.includes(experience)
        ? prev.filter((item) => item !== experience)
        : [...prev, experience]
    );
  };

  const handleDomainChange = (domain: string) => {
    setSelectedDomains((prev) =>
      prev.includes(domain)
        ? prev.filter((item) => item !== domain)
        : [...prev, domain]
    );
  };

  // Clear filters
  const clearExperienceFilters = () => setSelectedExperience([]);
  const clearDomainFilters = () => setSelectedDomains([]);

  // Close filter popups when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!(event.target as HTMLElement).closest(`.${styles.filterCard}`)) {
        setShowExperienceFilter(false);
        setShowDomainFilter(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <main className={styles.main}>
      <section className={styles.wrapper}>
        <header className={styles.header}>
          <h1>Current Openings</h1>
          <p>
            We offer an environment that’s inclusive, inspiring, and built for
            those who love to challenge and be challenged.
          </p>
        </header>

        {/* Loading State */}
        {loading && (
          <div className={styles.noHiring}>
            <p>Hold up, looking for jobs for you...</p>
          </div>
        )}

        {/* API Error State */}
        {!loading && apiError && (
          <div className={styles.noHiring}>
            <p>
              We&apos;re not actively hiring right now, but we&apos;d love to
              keep your information on record for future opportunities!
            </p>
          </div>
        )}

        {/* Content - only show when not loading and no error */}
        {!loading && !apiError && (
          <>
            {/* Filter Section */}
            <section
              className={styles.filtersSection}
              role="search"
              aria-label="Job filters"
            >
              <div className={styles.filtersContainer}>
                {/* Experience Filter */}
                <div className={styles.filterCard}>
                  <button
                    className={`${styles.filterButton} ${
                      selectedExperience.length > 0 ? styles.active : ""
                    }`}
                    onClick={() => {
                      setShowExperienceFilter(!showExperienceFilter);
                      setShowDomainFilter(false);
                    }}
                    aria-expanded={showExperienceFilter}
                    aria-haspopup="listbox"
                    aria-label="Filter by experience level"
                  >
                    <Filter size={16} />
                    <span>Experience</span>
                    {selectedExperience.length > 0 && (
                      <span className={styles.filterCount}>
                        ({selectedExperience.length})
                      </span>
                    )}
                  </button>

                  {showExperienceFilter && (
                    <div
                      className={styles.filterPopup}
                      role="listbox"
                      aria-label="Experience level options"
                    >
                      <div className={styles.filterHeader}>
                        <h3>Experience Level</h3>
                        <button
                          className={styles.closeButton}
                          onClick={() => setShowExperienceFilter(false)}
                          aria-label="Close experience filter"
                        >
                          <X size={18} />
                        </button>
                      </div>
                      <div className={styles.filterOptions}>
                        {experienceOptions.map((experience) => (
                          <label
                            key={experience}
                            className={styles.filterOption}
                          >
                            <input
                              type="checkbox"
                              checked={selectedExperience.includes(experience)}
                              onChange={() =>
                                handleExperienceChange(experience)
                              }
                              aria-describedby={`exp-${experience
                                .replace(" ", "-")
                                .toLowerCase()}`}
                            />
                            <span
                              id={`exp-${experience
                                .replace(" ", "-")
                                .toLowerCase()}`}
                            >
                              {experience}
                            </span>
                          </label>
                        ))}
                      </div>
                      <button
                        className={styles.clearButton}
                        onClick={clearExperienceFilters}
                        disabled={selectedExperience.length === 0}
                      >
                        Clear All
                      </button>
                    </div>
                  )}
                </div>

                {/* Domain Filter */}
                <div className={styles.filterCard}>
                  <button
                    className={`${styles.filterButton} ${
                      selectedDomains.length > 0 ? styles.active : ""
                    }`}
                    onClick={() => {
                      setShowDomainFilter(!showDomainFilter);
                      setShowExperienceFilter(false);
                    }}
                    aria-expanded={showDomainFilter}
                    aria-haspopup="listbox"
                    aria-label="Filter by domain"
                  >
                    <Filter size={16} />
                    <span>Domain</span>
                    {selectedDomains.length > 0 && (
                      <span className={styles.filterCount}>
                        ({selectedDomains.length})
                      </span>
                    )}
                  </button>

                  {showDomainFilter && (
                    <div
                      className={styles.filterPopup}
                      role="listbox"
                      aria-label="Domain options"
                    >
                      <div className={styles.filterHeader}>
                        <h3>Domain</h3>
                        <button
                          className={styles.closeButton}
                          onClick={() => setShowDomainFilter(false)}
                          aria-label="Close domain filter"
                        >
                          <X size={18} />
                        </button>
                      </div>
                      <div className={styles.filterOptions}>
                        {domainOptions.map((domain) => (
                          <label key={domain} className={styles.filterOption}>
                            <input
                              type="checkbox"
                              checked={selectedDomains.includes(domain)}
                              onChange={() => handleDomainChange(domain)}
                              aria-describedby={`domain-${domain
                                .replace(" ", "-")
                                .toLowerCase()}`}
                            />
                            <span
                              id={`domain-${domain
                                .replace(" ", "-")
                                .toLowerCase()}`}
                            >
                              {domain}
                            </span>
                          </label>
                        ))}
                      </div>
                      <button
                        className={styles.clearButton}
                        onClick={clearDomainFilters}
                        disabled={selectedDomains.length === 0}
                      >
                        Clear All
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Job Listings - Grouped by Domain */}
            <section className={styles.jobsSection}>
              {filteredJobs.length === 0 ? (
                <div className={styles.noResults}>
                  <h3>No jobs found</h3>
                  <p>Try adjusting your filters to see more results.</p>
                </div>
              ) : (
                // Group jobs by domain (client_name)
                Object.entries(
                  filteredJobs.reduce((acc: Record<string, Job[]>, job) => {
                    const domain = job.client_name || "Other";
                    if (!acc[domain]) acc[domain] = [];
                    acc[domain].push(job);
                    return acc;
                  }, {})
                ).map(([domain, jobsInDomain]) => (
                  <div key={domain}>
                    <h2 className={styles.domainName}>{domain}</h2>
                    <div className={styles.jobsContainer}>
                      {jobsInDomain.map((job) => (
                        <Card
                          key={job.id}
                          title={job.posting_title ?? ""}
                          subtitle={job.city ? `${job.city}` : "Remote"}
                          variant="jobs"
                          experience={job.work_experience || ""}
                          jobId={job.id}
                        />
                      ))}
                    </div>
                  </div>
                ))
              )}
            </section>
          </>
        )}
      </section>
    </main>
  );
};

export default JobListings;
