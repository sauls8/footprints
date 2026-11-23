#!/usr/bin/env python3
"""Generate IEEE-style Progress Report 5 PDF."""

from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import (
    BaseDocTemplate,
    Frame,
    PageTemplate,
    Paragraph,
)

OUT = Path("/workspace/docs/Mobile_Update_5.pdf")
OUT.parent.mkdir(parents=True, exist_ok=True)

INK = HexColor("#1a1a1a")
RULE = HexColor("#222222")
MUTED = HexColor("#333333")

styles = getSampleStyleSheet()
styles.add(
    ParagraphStyle(
        "IEEETitle",
        fontName="Times-Bold",
        fontSize=16,
        leading=19,
        alignment=TA_CENTER,
        textColor=INK,
        spaceAfter=8,
    )
)
styles.add(
    ParagraphStyle(
        "IEEEAuthors",
        fontName="Times-Roman",
        fontSize=11,
        leading=14,
        alignment=TA_CENTER,
        textColor=INK,
        spaceAfter=10,
    )
)
styles.add(
    ParagraphStyle(
        "IEEEBody",
        fontName="Times-Roman",
        fontSize=9,
        leading=11.2,
        alignment=TA_JUSTIFY,
        textColor=INK,
        spaceAfter=6,
    )
)
styles.add(
    ParagraphStyle(
        "IEEEHeading",
        fontName="Times-Bold",
        fontSize=10,
        leading=13,
        textColor=INK,
        spaceBefore=8,
        spaceAfter=4,
    )
)


def header_footer(canvas, doc):
    canvas.saveState()
    canvas.setStrokeColor(RULE)
    canvas.setLineWidth(0.6)
    canvas.line(0.7 * inch, letter[1] - 0.55 * inch, letter[0] - 0.7 * inch, letter[1] - 0.55 * inch)
    canvas.setFont("Times-Italic", 8)
    canvas.drawString(0.7 * inch, letter[1] - 0.48 * inch, "Footprints: Progress Report 5")
    canvas.drawRightString(letter[0] - 0.7 * inch, letter[1] - 0.48 * inch, "Jongewaard & Sanchez")
    canvas.line(0.7 * inch, 0.55 * inch, letter[0] - 0.7 * inch, 0.55 * inch)
    canvas.setFont("Times-Roman", 8)
    canvas.drawCentredString(letter[0] / 2, 0.38 * inch, str(doc.page))
    canvas.restoreState()


page_w, page_h = letter
margin_x = 0.7 * inch
margin_top = 0.7 * inch
margin_bottom = 0.7 * inch
gutter = 0.25 * inch
col_w = (page_w - 2 * margin_x - gutter) / 2
col_h = page_h - margin_top - margin_bottom

left = Frame(margin_x, margin_bottom, col_w, col_h, id="left")
right = Frame(margin_x + col_w + gutter, margin_bottom, col_w, col_h, id="right")

doc = BaseDocTemplate(
    str(OUT),
    pagesize=letter,
    title="Footprints: Progress Report 5",
    author="Joss Jongewaard, Saul Sanchez",
)
doc.addPageTemplates(
    [PageTemplate(id="TwoCol", frames=[left, right], onPage=header_footer)]
)

story = []
story.append(Paragraph("Footprints: Progress Report 5", styles["IEEETitle"]))
story.append(Paragraph("Joss Jongewaard, Saul Sanchez", styles["IEEEAuthors"]))
story.append(
    Paragraph(
        "<b>Abstract</b>&mdash;During the past two weeks, our primary focus has been "
        "implementing the core features of Footprints. We finalized a data model for "
        "visits and journal entries, built the main navigation structure, and connected "
        "visits to an interactive map. Users can now log places they have been, write "
        "journal entries, and view basic exploration statistics. This work gives us a "
        "working prototype to continue building on.",
        styles["IEEEBody"],
    )
)

story.append(Paragraph("I. INTRODUCTION", styles["IEEEHeading"]))
story.append(
    Paragraph(
        "Footprints is a mobile exploration and travel-journal application that allows "
        "users to document places they have visited, record memories, and visualize "
        "their personal travel history. While many travel applications focus on "
        "discovering new locations, Footprints emphasizes preserving personal "
        "experiences through journal entries, ratings, and map-based tracking.",
        styles["IEEEBody"],
    )
)
story.append(
    Paragraph(
        "This cycle focused on getting those core pieces into a usable prototype. The "
        "app currently runs as a mobile-width web application so we can test the "
        "interface quickly. Visit data is stored locally on the device.",
        styles["IEEEBody"],
    )
)

story.append(Paragraph("II. DATA MODEL", styles["IEEEHeading"]))
story.append(
    Paragraph(
        "We defined two main records. A visit stores the place name, city, country, "
        "map coordinates, date, rating, mood, tags, and notes. A journal entry stores "
        "a longer write-up and can optionally link to a visit. Statistics such as "
        "number of countries or cities are calculated from the visit list instead of "
        "being stored separately. This keeps the data simple and avoids values getting "
        "out of sync.",
        styles["IEEEBody"],
    )
)

story.append(Paragraph("III. IMPLEMENTATION", styles["IEEEHeading"]))
story.append(
    Paragraph(
        "The prototype has four main screens: Map, Visits, Journal, and Stats. Bottom "
        "navigation lets users move between them. On the map, tapping a location opens "
        "a form to log a visit at those coordinates, and tapping a pin opens the "
        "saved visit. Visits can be created, edited, deleted, and searched by place, "
        "city, or tag. Journal entries can stand on their own or be attached to a visit.",
        styles["IEEEBody"],
    )
)
story.append(
    Paragraph(
        "The map uses Leaflet with publicly available map tiles. Data is saved in "
        "local storage so the prototype does not need a server or user accounts. Sample "
        "visits are included so the screens can be tested with existing data as well "
        "as empty states.",
        styles["IEEEBody"],
    )
)

story.append(Paragraph("IV. CURRENT STATUS AND NEXT STEPS", styles["IEEEHeading"]))
story.append(
    Paragraph(
        "Core navigation and visit management are in place, along with journal entries "
        "and basic statistics and achievements. Photo attachments are not finished yet. "
        "Tapped map coordinates also still need to be converted into a suggested place "
        "name. Next we plan to add photo support, reverse geocoding, and a way to "
        "export visit data so it is not limited to a single browser.",
        styles["IEEEBody"],
    )
)

story.append(Paragraph("V. CONCLUSION", styles["IEEEHeading"]))
story.append(
    Paragraph(
        "Over the past two weeks we implemented the data model, main screens, and "
        "visit workflow for Footprints. Users can log visits on a map, keep a journal, "
        "and see simple exploration stats. Upcoming work will focus on photos, "
        "location lookup, and making stored visits easier to move between devices.",
        styles["IEEEBody"],
    )
)

doc.build(story)
print(f"wrote {OUT} ({OUT.stat().st_size} bytes)")
