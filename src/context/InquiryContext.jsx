import React, { createContext, useState, useEffect } from 'react';

export const InquiryContext = createContext();

const MOCK_INQUIRIES = [
  {
    id: '1',
    name: 'Rajesh Malhotra',
    email: 'rajesh.malhotra@zenithcorps.com',
    projectType: 'Corporate Office Fit-Out',
    budget: '₹50L - ₹1Cr',
    message: 'We are looking for an end-to-end turnkey contracting agency to renovate our new 8,000 sq ft office in BKC. Project includes complete civil modifications, MEP works, premium custom woodwork, and layout management. We require premium finishing and strict adherence to a 60-day timeline.',
    date: '2026-05-18T10:15:30Z',
    status: 'unread',
  },
  {
    id: '2',
    name: 'Priya Sen',
    email: 'priya.sen@outlook.com',
    projectType: 'Luxury Residential Villa',
    budget: '₹1Cr+',
    message: 'Turnkey renovation of our 4-BHK duplex villa in Alibaug. We need high-end architectural coordination, premium marble flooring, custom false ceiling design, electrical rewiring, and bespoke wardrobes. Sakaldeep\'s personal site supervision is highly preferred.',
    date: '2026-05-19T14:45:00Z',
    status: 'read',
  },
  {
    id: '3',
    name: 'Vikram Aditya',
    email: 'vikram.aditya@horizonretail.in',
    projectType: 'Commercial Showroom',
    budget: '₹25L - ₹50L',
    message: 'Looking for a contractor to execute civil and electrical work for a luxury boutique showroom on MG Road. Glass frontage, heavy load lighting setups, high-strength flooring, and premium painting. Execution must start within a week.',
    date: '2026-05-20T09:30:15Z',
    status: 'unread',
  }
];

export const InquiryProvider = ({ children }) => {
  const [inquiries, setInquiries] = useState(() => {
    const saved = localStorage.getItem('aeworks_inquiries');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing inquiries', e);
      }
    }
    return MOCK_INQUIRIES;
  });

  useEffect(() => {
    localStorage.setItem('aeworks_inquiries', JSON.stringify(inquiries));
  }, [inquiries]);

  const submitInquiry = (inquiryData) => {
    const newInquiry = {
      id: Date.now().toString(),
      name: inquiryData.name,
      email: inquiryData.email,
      projectType: inquiryData.projectType,
      budget: inquiryData.budget,
      message: inquiryData.message,
      date: new Date().toISOString(),
      status: 'unread',
    };
    setInquiries((prev) => [newInquiry, ...prev]);
  };

  const markAsRead = (id) => {
    setInquiries((prev) =>
      prev.map((inq) => (inq.id === id ? { ...inq, status: 'read' } : inq))
    );
  };

  const deleteInquiry = (id) => {
    setInquiries((prev) => prev.filter((inq) => inq.id !== id));
  };

  return (
    <InquiryContext.Provider
      value={{
        inquiries,
        submitInquiry,
        markAsRead,
        deleteInquiry,
      }}
    >
      {children}
    </InquiryContext.Provider>
  );
};
