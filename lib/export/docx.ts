import {
  Document,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  Packer,
  BorderStyle,
} from "docx";

export interface ResumeData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    linkedin?: string;
    website?: string;
  };
  summary: string;
  experiences: Array<{
    company: string;
    position: string;
    location: string;
    startDate: string;
    endDate: string;
    bullets: string[];
  }>;
  education: Array<{
    institution: string;
    degree: string;
    location?: string;
    startDate?: string;
    endDate?: string;
    gpa?: string;
  }>;
  skills: {
    languages?: string[];
    frameworks?: string[];
    tools?: string[];
    all?: string[];
  };
  certifications?: string[];
}

export async function generateDocxBuffer(data: ResumeData): Promise<Buffer> {
  const children: Paragraph[] = [];

  // Header: Name
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 100 },
      children: [
        new TextRun({
          text: data.personalInfo.fullName.toUpperCase(),
          bold: true,
          size: 32, // 16pt
          font: "Calibri",
        }),
      ],
    })
  );

  // Contact line
  const contactParts = [
    data.personalInfo.email,
    data.personalInfo.phone,
    data.personalInfo.location,
    data.personalInfo.linkedin,
    data.personalInfo.website,
  ].filter(Boolean);

  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
      children: [
        new TextRun({
          text: contactParts.join(" • "),
          size: 20, // 10pt
          font: "Calibri",
        }),
      ],
    })
  );

  // Section Heading Helper
  const addSectionHeading = (title: string) => {
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 240, after: 120 },
        border: {
          bottom: {
            color: "999999",
            space: 1,
            style: BorderStyle.SINGLE,
            size: 6,
          },
        },
        children: [
          new TextRun({
            text: title.toUpperCase(),
            bold: true,
            size: 24, // 12pt
            font: "Calibri",
          }),
        ],
      })
    );
  };

  // Professional Summary
  if (data.summary) {
    addSectionHeading("Professional Summary");
    children.push(
      new Paragraph({
        spacing: { after: 200 },
        children: [
          new TextRun({
            text: data.summary,
            size: 21,
            font: "Calibri",
          }),
        ],
      })
    );
  }

  // Work Experience
  if (data.experiences && data.experiences.length > 0) {
    addSectionHeading("Work Experience");
    for (const exp of data.experiences) {
      // Position and dates
      children.push(
        new Paragraph({
          spacing: { before: 120, after: 40 },
          children: [
            new TextRun({
              text: exp.position,
              bold: true,
              size: 22,
              font: "Calibri",
            }),
            new TextRun({
              text: ` | ${exp.company}`,
              size: 22,
              font: "Calibri",
            }),
            new TextRun({
              text: ` (${exp.startDate} – ${exp.endDate})`,
              italics: true,
              size: 20,
              font: "Calibri",
            }),
          ],
        })
      );

      // Bullets
      for (const bullet of exp.bullets) {
        if (bullet.trim()) {
          children.push(
            new Paragraph({
              bullet: { level: 0 },
              spacing: { after: 60 },
              children: [
                new TextRun({
                  text: bullet,
                  size: 21,
                  font: "Calibri",
                }),
              ],
            })
          );
        }
      }
    }
  }

  // Skills
  if (data.skills) {
    addSectionHeading("Technical Skills");
    const skillsList = data.skills.all || [
      ...(data.skills.languages || []),
      ...(data.skills.frameworks || []),
      ...(data.skills.tools || []),
    ];
    if (skillsList.length > 0) {
      children.push(
        new Paragraph({
          spacing: { after: 160 },
          children: [
            new TextRun({
              text: skillsList.join(", "),
              size: 21,
              font: "Calibri",
            }),
          ],
        })
      );
    }
  }

  // Education
  if (data.education && data.education.length > 0) {
    addSectionHeading("Education");
    for (const edu of data.education) {
      children.push(
        new Paragraph({
          spacing: { before: 80, after: 40 },
          children: [
            new TextRun({
              text: edu.degree,
              bold: true,
              size: 22,
              font: "Calibri",
            }),
            new TextRun({
              text: ` - ${edu.institution}`,
              size: 22,
              font: "Calibri",
            }),
            ...(edu.endDate ? [
              new TextRun({
                text: ` (${edu.endDate})`,
                italics: true,
                size: 20,
                font: "Calibri",
              }),
            ] : []),
          ],
        })
      );
    }
  }

  // Certifications
  if (data.certifications && data.certifications.length > 0) {
    addSectionHeading("Certifications");
    for (const cert of data.certifications) {
      children.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { after: 40 },
          children: [
            new TextRun({
              text: cert,
              size: 21,
              font: "Calibri",
            }),
          ],
        })
      );
    }
  }

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 720, // 0.5 in
              right: 720,
              bottom: 720,
              left: 720,
            },
          },
        },
        children,
      },
    ],
  });

  return await Packer.toBuffer(doc);
}
