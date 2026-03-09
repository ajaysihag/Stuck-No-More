import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 11,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  tagline: {
    fontSize: 10,
    color: "#78716c",
    marginBottom: 24,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 9,
    fontWeight: "bold",
    color: "#78716c",
    textTransform: "uppercase",
    marginBottom: 6,
  },
  body: {
    lineHeight: 1.5,
    marginBottom: 4,
  },
  listItem: {
    flexDirection: "row",
    marginBottom: 3,
    lineHeight: 1.4,
  },
  bullet: {
    marginRight: 6,
  },
  weekBox: {
    marginBottom: 12,
    padding: 10,
    backgroundColor: "#fafaf9",
    borderRadius: 4,
  },
  weekTitle: {
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 6,
  },
  verdict: {
    backgroundColor: "#ccfbf1",
    padding: 8,
    borderRadius: 4,
    marginBottom: 16,
  },
});

const STATE_LABELS: Record<string, string> = {
  right_effort_wrong_direction: "Right effort, wrong direction",
  right_direction_weak_execution: "Right direction, weak execution",
  too_scattered: "Too scattered",
  too_early_to_judge: "Too early to judge",
  almost_job_ready: "Almost job-ready but lacks confidence",
};

const VERDICT_LABELS: Record<string, string> = {
  continue: "Continue",
  narrow_focus: "Narrow your focus",
  switch: "Switch approach",
};

interface ReportPDFDocumentProps {
  report: {
    state: string;
    verdict: string;
    honestFeedback: string;
    stopDoing: string[];
    doNext: string[];
    actionPlan: { week: number; focus: string; tasks: string[] }[];
    checkpointStatement: string;
  };
}

export function ReportPDFDocument({ report }: ReportPDFDocumentProps) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>StuckNoMore</Text>
        <Text style={styles.tagline}>From confusion to clarity.</Text>

        <View style={styles.verdict}>
          <Text style={styles.sectionTitle}>Verdict</Text>
          <Text>{VERDICT_LABELS[report.verdict] || report.verdict}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your diagnosis</Text>
          <Text style={styles.body}>
            {STATE_LABELS[report.state] || report.state}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Honest feedback</Text>
          <Text style={styles.body}>{report.honestFeedback}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What to stop</Text>
          {report.stopDoing.map((item, i) => (
            <View key={i} style={styles.listItem}>
              <Text style={styles.bullet}>×</Text>
              <Text>{item}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What to do next</Text>
          {report.doNext.map((item, i) => (
            <View key={i} style={styles.listItem}>
              <Text style={styles.bullet}>✓</Text>
              <Text>{item}</Text>
            </View>
          ))}
        </View>
      </Page>

      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>30-day action plan</Text>
        <Text style={styles.tagline}>StuckNoMore</Text>

        {report.actionPlan.map((week) => (
          <View key={week.week} style={styles.weekBox}>
            <Text style={styles.weekTitle}>
              Week {week.week}: {week.focus}
            </Text>
            {week.tasks.map((task, i) => (
              <View key={i} style={styles.listItem}>
                <Text style={styles.bullet}>•</Text>
                <Text>{task}</Text>
              </View>
            ))}
          </View>
        ))}

        <View style={[styles.verdict, { marginTop: 16 }]}>
          <Text style={styles.sectionTitle}>Progress checkpoint</Text>
          <Text>{report.checkpointStatement}</Text>
        </View>
      </Page>
    </Document>
  );
}
