"use client";

import React from "react";
import { createClientFeature, TextStateFeatureClient } from "@payloadcms/richtext-lexical/client";
import { $isRangeSelection, $isTextNode } from "@payloadcms/richtext-lexical/lexical";
import type { textStyles } from "@/lib/editor";

type StyleState = typeof textStyles;
type StyleKey = "size" | "font" | "color";

const labels: Record<StyleKey, string> = {
  size: "Size",
  font: "Font",
  color: "Color",
};

// Use one Payload plugin for all attributes so their styles are combined.
export const ChapterTextStyles = createClientFeature<{ state: StyleState }>((context) => {
  const provider = TextStateFeatureClient(context.props);
  const feature = typeof provider.feature === "function"
    ? provider.feature(context)
    : provider.feature;
  const original = feature.toolbarFixed?.groups[0];
  const groups = original?.type === "dropdown"
    ? (["size", "font", "color"] as const).map((key, index) => ({
        ...original,
        key: labels[key],
        order: 30 + index,
        ChildComponent: () => <span>{labels[key]}</span>,
        items: original.items.filter((item) => item.key in context.props.state[key]).map((item) => ({
          ...item,
          isActive: ({ selection }: Parameters<NonNullable<typeof item.isActive>>[0]) => {
            if (!$isRangeSelection(selection)) return false;
            const nodes = selection.getNodes().filter($isTextNode);
            return nodes.length > 0 && nodes.every((node) => node.exportJSON().$?.[key] === item.key);
          },
        })),
      }))
    : [];
  return {
    plugins: feature.plugins,
    toolbarFixed: { groups },
    toolbarInline: { groups },
  };
});
