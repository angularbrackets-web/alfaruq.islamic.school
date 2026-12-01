"use client";
import React, { useEffect } from "react";
import Link from "next/link";

export default function AnnualReportPage() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };
    const observer = new window.IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    }, observerOptions);
    document.querySelectorAll(".fade-in").forEach((el) => {
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const CURRENT_PDF = "/data/AERR-Al-Faruq-Islamic-School-2026-2027.pdf";

  const coreValues = [
    "Faith (Iman)",
    "Excellence (Ihsan)",
    "Respect",
    "Integrity",
    "Service",
    "Responsibility",
    "Lifelong Learning",
    "Community",
  ];

  const previousReports = [
    { year: "2024-2025", href: "/data/AERR-Al-Faruq-Islamic-School-2024-2025.pdf" },
  ];

  const downloadIcon = (
    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center fade-in">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
            2026-2027 School Year
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Annual Education Results Report
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Al Faruq Islamic School&apos;s 2026-2027 Annual Education Results Report (AERR), covering
            our Education Plan priorities, Alberta Education Assurance Survey results, student growth
            and achievement, learning supports, governance, and budget information.
          </p>
          <a
            href={CURRENT_PDF}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-full hover:from-blue-700 hover:to-cyan-600 transition-all hover:scale-105 hover:shadow-lg"
          >
            {downloadIcon}
            Download Full Report (PDF)
          </a>
          <p className="text-sm text-gray-500 mt-4">
            Approved by the Downtown Islamic Association on November 29, 2026.
          </p>
        </div>
      </section>

      {/* Embedded Report */}
      <section className="pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto fade-in">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <object
              data={CURRENT_PDF}
              type="application/pdf"
              className="w-full h-[80vh] min-h-[600px]"
              aria-label="Annual Education Results Report 2026-2027"
            >
              <div className="p-8 text-center text-gray-600">
                <p className="mb-4">Your browser can&apos;t display the report here.</p>
                <a
                  href={CURRENT_PDF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 font-semibold underline"
                >
                  Open the 2026-2027 AERR (PDF)
                </a>
              </div>
            </object>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="fade-in grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Vision</h2>
              <p className="text-lg text-gray-600">
                To nurture knowledgeable, confident, compassionate, and faithful Muslim learners who
                contribute positively to Alberta and Canada.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Mission</h2>
              <p className="text-lg text-gray-600">
                Al Faruq Islamic School provides an Alberta curriculum-based education integrated with
                Islamic values, Qur&apos;anic understanding, Arabic language learning, and character
                development to prepare students for lifelong success and responsible citizenship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-5xl mx-auto">
          <div className="fade-in">
            <h2 className="text-3xl font-bold mb-8 text-center">Our Core Values</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {coreValues.map((value) => (
                <div key={value} className="bg-white/10 rounded-xl p-6 text-center backdrop-blur">
                  <h3 className="font-bold text-lg">{value}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Previous Reports */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto fade-in">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Previous Reports</h2>
          <ul className="space-y-3">
            {previousReports.map((report) => (
              <li key={report.year}>
                <a
                  href={report.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 font-medium hover:text-blue-800"
                >
                  {downloadIcon}
                  Annual Education Results Report {report.year} (PDF)
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Download CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-cyan-500">
        <div className="max-w-4xl mx-auto text-center fade-in">
          <h2 className="text-3xl font-bold text-white mb-4">Download the Full Report</h2>
          <p className="text-blue-100 mb-8 text-lg">
            Get the complete 2026-2027 Annual Education Results Report as a PDF.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={CURRENT_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-full hover:bg-blue-50 transition-all hover:scale-105"
            >
              {downloadIcon}
              Download PDF
            </a>
            <Link
              href="/"
              className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white/10 transition-all"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Return Home
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-5xl mx-auto text-center fade-in">
          <p className="text-gray-600 mb-2">
            For more information regarding the 2026-2027 Annual Education Results Report, please contact:
          </p>
          <p className="text-gray-600">Email: info@alfaruqcentre.com | Phone: (780)-243-8811</p>
          <p className="text-gray-500 text-sm mt-4">
            Al Faruq Islamic School South Campus | 4410 127 Street SW, Edmonton, AB T6W 1A2
          </p>
        </div>
      </section>
    </div>
  );
}
