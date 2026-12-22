"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin, Linkedin, Mail, Globe } from "lucide-react";
import type { TeamMember } from "@/types";

interface Props { members: TeamMember[]; }

function MemberCard({ member, index }: { member: TeamMember; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="group relative bg-card border border-border/40 rounded-2xl overflow-hidden shadow-sm hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300"
    >
      <div className="relative h-60 bg-gradient-to-br from-finnova-deep/20 to-finnova-mid/10 overflow-hidden">
        {member.photo ? (
          <Image
            src={member.photo}
            alt={member.name}
            fill
            className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center text-accent text-2xl font-bold">
              {member.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/5 to-transparent" />
        <div className="absolute top-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {member.linkedin && (
            <a href={member.linkedin} target="_blank" rel="noopener noreferrer"
              className="w-8 h-8 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
              <Linkedin className="w-3.5 h-3.5" />
            </a>
          )}
          {member.email && (
            <a href={`mailto:${member.email}`}
              className="w-8 h-8 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
              <Mail className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
      <div className="p-4 pt-3">
        <h3 className="font-bold text-foreground text-sm leading-tight mb-1">{member.name}</h3>
        <p className="text-accent text-xs font-medium mb-2 leading-tight">{member.role}</p>
        {member.location && (
          <div className="flex items-center gap-1 text-muted-foreground">
            <MapPin className="w-3 h-3 shrink-0" />
            <span className="text-xs">{member.location}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function TeamSection({ members }: Props) {
  const equipo        = members.filter(m => m.group === "equipo");
  const internacional = members.filter(m => m.group === "internacional");

  return (
    <section id="team" className="py-20 bg-background relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/4 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-finnova-mid/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative">

        {/* Equipo Finnova */}
        {equipo.length > 0 && (
          <div className="mb-20">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.4 }}
              className="flex items-center gap-4 mb-8">
              <div className="flex-1 h-px bg-border/50" />
              <span className="text-sm font-semibold text-muted-foreground uppercase tracking-widest px-2">
                Equipo Finnova
              </span>
              <div className="flex-1 h-px bg-border/50" />
            </motion.div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
              {equipo.map((m, i) => <MemberCard key={m.id} member={m} index={i} />)}
            </div>
          </div>
        )}

        {/* Red Internacional */}
        {internacional.length > 0 && (
          <div>
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.4 }}
              className="flex items-center gap-4 mb-8">
              <div className="flex-1 h-px bg-border/50" />
              <div className="flex items-center gap-2 px-2">
                <Globe className="w-4 h-4 text-emerald-400" />
                <span className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">
                  Red Internacional
                </span>
              </div>
              <div className="flex-1 h-px bg-border/50" />
            </motion.div>
            <p className="text-center text-sm text-muted-foreground mb-8 -mt-2">
              Asesores y partners estratégicos en todo el mundo
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
              {internacional.map((m, i) => <MemberCard key={m.id} member={m} index={i} />)}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
