"use client";

import dynamic from "next/dynamic";

/** Code-splits framer-motion + Features from the main entry (Hero still loads its own chunk). */
export default dynamic(() => import("./Features"));
