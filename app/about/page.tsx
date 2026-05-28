"use client";

import React from "react";
import Breadcrumbs from "../../components/Breadcrumbs";
import QualityService from "../../sections/QualityService";
import EventsList from "../../sections/EventsList";

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs title="About us" />
      <QualityService />
      <EventsList />
    </>
  );
}
