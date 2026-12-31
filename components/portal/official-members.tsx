"use client";

import React, { useState, useEffect } from "react";
import { Phone, MessageCircle, ShieldCheck, Lock, Pencil, Check, X } from "lucide-react";

interface OfficialMember {
  id: number;
  post: string;
  name: string;
  panchayat: string;
  phone: string;
  image?: string;
}

// DEFAULT DATA (Yahan sahi details bhar dein taaki sabko live dikhe)
const DEFAULT_MEMBERS: OfficialMember[] = [
  {
    id: 1,
    post: "Current Gram Mukhiya",
    name: "Shri Bihari Sada",
    panchayat: "ग्राम पंचायत भिखारीघाट",
    phone: "9876543210",
    image: "",
  },
  {
    id: 2,
    post: "Current Panchayat Samiti",
    name: "Smt. Lalita Devi",
    panchayat: "ग्राम पंचायत भिखारीघाट",
    phone: "9876543211",
    image: "",
  },
  {
    id: 3,
    post: "Current Gram Sarpanch",
    name: "Shri Ashutosh Kumar",
    panchayat: "ग्राम कचहरी भिखारीघाट",
    phone: "9876543212",
    image: "",
  },
];

export function OfficialMembers() {
  const [members, setMembers] = useState<OfficialMember[]>(DEFAULT_MEMBERS);
  const [isEditing, setIsEditing] = useState(false);
  const [draftMembers, setDraftMembers] = useState<OfficialMember[]>(DEFAULT_MEMBERS);

  // Saved data load karein
  useEffect(() => {
    const saved = localStorage.getItem("bhikharighat_official_members");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setMembers(parsed);
        setDraftMembers(parsed);
      } catch (e) {
        console.error("Failed to parse saved members", e);
      }
    }
  }, []);

  // Input change handler
  const handleChange = (id: number, field: keyof OfficialMember, value: string) => {
    setDraftMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, [field]: value } : m))
    );
  };

  // Save changes
  const handleSave = () => {
    setMembers(draftMembers);
    localStorage.setItem("bhikharighat_official_members", JSON.stringify(draftMembers));
    setIsEditing(false);
  };

  // Cancel editing
  const handleCancel = () => {
    setDraftMembers(members);
    setIsEditing(false);
  };

  return (
    <section className="w-full max-w-6xl mx-auto my-8 px-4">
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 md:p-8">
        {/* Header + Admin Fix Button */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-emerald-700 text-xs font-semibold mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Panchayat Representatives</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">
              Official Village Members
            </h2>
          </div>

          {/* Admin Edit / Save Controls */}
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 hover:bg-emerald-50 text-gray-700 hover:text-emerald-800 border border-gray-200 text-xs font-semibold transition"
              title="Fix Name, Post & Number"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Admin: Fix Details</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={handleSave}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Save All</span>
              </button>
              <button
                onClick={handleCancel}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold transition"
              >
                <X className="w-3.5 h-3.5" />
                <span>Cancel</span>
              </button>
            </div>
          )}
        </div>

        {/* 3 Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {(isEditing ? draftMembers : members).map((member) => {
            const initial = member.name.trim().charAt(0) || "P";

            return (
              <div
                key={member.id}
                className="rounded-2xl border border-gray-200 bg-gray-50/40 p-5 flex flex-col justify-between transition"
              >
                {isEditing ? (
                  /* ADMIN EDIT MODE (Teeno ko fix karne ke inputs) */
                  <div className="space-y-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-500 mb-1">
                        Post (पद)
                      </label>
                      <input
                        type="text"
                        value={member.post}
                        onChange={(e) => handleChange(member.id, "post", e.target.value)}
                        className="w-full px-3 py-1.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-emerald-600 bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-gray-500 mb-1">
                        Full Name (नाम)
                      </label>
                      <input
                        type="text"
                        value={member.name}
                        onChange={(e) => handleChange(member.id, "name", e.target.value)}
                        className="w-full px-3 py-1.5 text-sm font-semibold border border-gray-300 rounded-lg focus:outline-none focus:border-emerald-600 bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-gray-500 mb-1">
                        Panchayat / Kachahari
                      </label>
                      <input
                        type="text"
                        value={member.panchayat}
                        onChange={(e) => handleChange(member.id, "panchayat", e.target.value)}
                        className="w-full px-3 py-1.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-emerald-600 bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-gray-500 mb-1">
                        Mobile Number (10 Digits)
                      </label>
                      <input
                        type="tel"
                        value={member.phone}
                        onChange={(e) => handleChange(member.id, "phone", e.target.value)}
                        placeholder="9876543210"
                        className="w-full px-3 py-1.5 text-sm font-bold text-emerald-800 border border-gray-300 rounded-lg focus:outline-none focus:border-emerald-600 bg-white"
                      />
                    </div>
                  </div>
                ) : (
                  /* PUBLIC VIEW MODE (Sabko dikhne wala card) */
                  <>
                    <div className="flex items-start gap-4 mb-5">
                      {member.image ? (
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-14 h-14 rounded-2xl object-cover border border-emerald-200 shrink-0"
                        />
                      ) : (
                        <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 font-bold text-lg shrink-0">
                          {initial}
                        </div>
                      )}

                      <div className="min-w-0">
                        <span className="inline-block bg-emerald-100 text-emerald-800 text-[11px] font-semibold px-2.5 py-0.5 rounded-full mb-1">
                          {member.post}
                        </span>
                        <h3 className="text-base font-bold text-gray-900 truncate">
                          {member.name}
                        </h3>
                        <p className="text-xs text-gray-500 mb-1.5">
                          {member.panchayat}
                        </p>
                        {/* Visible Mobile Number */}
                        <p className="text-sm font-bold text-emerald-800 tracking-wide">
                          +91 {member.phone}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <a
                        href={`tel:+91${member.phone}`}
                        className="flex items-center justify-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold py-2.5 px-4 rounded-full transition"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Call</span>
                      </a>

                      <a
                        href={`https://wa.me{member.phone}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-800 border border-gray-300 text-xs font-semibold py-2.5 px-4 rounded-full transition"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default OfficialMembers;
