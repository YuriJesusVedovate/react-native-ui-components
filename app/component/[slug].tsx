import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import * as Clipboard from "expo-clipboard";
import { useTheme } from "../../src/theme";
import {
  Button,
  Card,
  Badge,
  Avatar,
  Switch,
  Spinner,
  Divider,
  TextInput as CustomTextInput,
  Calendar,
} from "../../src/components/ui";
import { getComponentBySlug, categoryLabels } from "../../src/data/components";

type TabType = "preview" | "code" | "props";

function CalendarPreview({ colors, spacing, styles }: any) {
  const [singleDate, setSingleDate] = useState<Date | null>(null);
  const [rangeDate, setRangeDate] = useState<{
    start: Date | null;
    end: Date | null;
  }>({
    start: null,
    end: null,
  });
  const [multipleDates, setMultipleDates] = useState<Date[]>([]);

  const today = new Date();
  const events = [
    {
      date: new Date(today.getFullYear(), today.getMonth(), 15),
      color: "#22C55E",
    },
    {
      date: new Date(today.getFullYear(), today.getMonth(), 20),
      color: "#F59E0B",
    },
    {
      date: new Date(today.getFullYear(), today.getMonth(), 25),
      color: "#EF4444",
    },
  ];

  const disabledDates = [
    new Date(today.getFullYear(), today.getMonth(), 10),
    new Date(today.getFullYear(), today.getMonth(), 11),
  ];

  return (
    <View>
      <Text style={styles.sectionTitle}>Data única</Text>
      <View style={[styles.previewBox, { alignItems: "center" }]}>
        <Calendar
          mode="single"
          selectedDate={singleDate}
          onDateSelect={setSingleDate}
          events={events}
        />
        {singleDate && (
          <Text style={{ color: colors.textSecondary, marginTop: spacing.sm }}>
            Selecionado: {singleDate.toLocaleDateString("pt-BR")}
          </Text>
        )}
      </View>

      <View style={{ height: spacing.lg }} />

      <Text style={styles.sectionTitle}>Intervalo de datas</Text>
      <View style={[styles.previewBox, { alignItems: "center" }]}>
        <Calendar
          mode="range"
          selectedRange={rangeDate}
          onRangeSelect={setRangeDate}
        />
        {rangeDate.start && rangeDate.end && (
          <Text style={{ color: colors.textSecondary, marginTop: spacing.sm }}>
            {rangeDate.start.toLocaleDateString("pt-BR")} -{" "}
            {rangeDate.end.toLocaleDateString("pt-BR")}
          </Text>
        )}
      </View>

      <View style={{ height: spacing.lg }} />

      <Text style={styles.sectionTitle}>Múltiplas datas</Text>
      <View style={[styles.previewBox, { alignItems: "center" }]}>
        <Calendar
          mode="multiple"
          selectedDates={multipleDates}
          onMultipleSelect={setMultipleDates}
          disabledDates={disabledDates}
        />
        {multipleDates.length > 0 && (
          <Text style={{ color: colors.textSecondary, marginTop: spacing.sm }}>
            {multipleDates.length} data(s) selecionada(s)
          </Text>
        )}
      </View>

      <View style={{ height: spacing.lg }} />

      <Text style={styles.sectionTitle}>Tamanhos</Text>
      <View
        style={[styles.previewBox, { alignItems: "center", gap: spacing.md }]}
      >
        <Text style={{ color: colors.textSecondary }}>Small</Text>
        <Calendar size="sm" />
        <Text style={{ color: colors.textSecondary, marginTop: spacing.md }}>
          Large
        </Text>
        <Calendar size="lg" />
      </View>
    </View>
  );
}

export default function ComponentDetailScreen() {
  const router = useRouter();
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { colors, spacing, fontSize, borderRadius } = useTheme();
  const [activeTab, setActiveTab] = useState<TabType>("preview");
  const [copied, setCopied] = useState(false);

  const component = getComponentBySlug(slug || "");

  if (!component) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
        <View
          style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
        >
          <Text style={{ color: colors.text }}>Componente não encontrado</Text>
        </View>
      </SafeAreaView>
    );
  }

  const handleCopyCode = async () => {
    await Clipboard.setStringAsync(component.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    backButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.surface,
      alignItems: "center",
      justifyContent: "center",
      marginRight: spacing.md,
    },
    headerContent: {
      flex: 1,
    },
    headerTitle: {
      fontSize: fontSize.xl,
      fontWeight: "700",
      color: colors.text,
    },
    headerSubtitle: {
      fontSize: fontSize.sm,
      color: colors.textSecondary,
      marginTop: 2,
    },
    tabsContainer: {
      flexDirection: "row",
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      gap: spacing.sm,
    },
    tab: {
      paddingVertical: spacing.xs,
      paddingHorizontal: spacing.md,
      borderRadius: borderRadius.md,
    },
    tabText: {
      fontSize: fontSize.sm,
      fontWeight: "500",
    },
    content: {
      flex: 1,
      padding: spacing.md,
    },
    previewSection: {
      marginBottom: spacing.lg,
    },
    sectionTitle: {
      fontSize: fontSize.md,
      fontWeight: "600",
      color: colors.text,
      marginBottom: spacing.md,
    },
    previewBox: {
      backgroundColor: colors.surface,
      borderRadius: borderRadius.lg,
      padding: spacing.lg,
      alignItems: "center",
      borderWidth: 1,
      borderColor: colors.border,
    },
    previewRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: spacing.sm,
      justifyContent: "center",
      marginBottom: spacing.md,
    },
    codeContainer: {
      backgroundColor: colors.surface,
      borderRadius: borderRadius.lg,
      borderWidth: 1,
      borderColor: colors.border,
      overflow: "hidden",
    },
    codeHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      backgroundColor: colors.surfaceSecondary,
    },
    codeHeaderText: {
      fontSize: fontSize.sm,
      color: colors.textSecondary,
      fontWeight: "500",
    },
    copyButton: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: spacing.xs,
      paddingHorizontal: spacing.sm,
      borderRadius: borderRadius.sm,
      backgroundColor: copied ? colors.success + "20" : "transparent",
    },
    copyText: {
      fontSize: fontSize.xs,
      marginLeft: spacing.xs,
      fontWeight: "500",
    },
    codeContent: {
      padding: spacing.md,
    },
    codeText: {
      fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
      fontSize: fontSize.sm,
      color: colors.text,
      lineHeight: fontSize.sm * 1.6,
    },
    propsTable: {
      backgroundColor: colors.surface,
      borderRadius: borderRadius.lg,
      borderWidth: 1,
      borderColor: colors.border,
      overflow: "hidden",
    },
    propRow: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    propName: {
      fontSize: fontSize.sm,
      fontWeight: "600",
      color: colors.primary,
      marginBottom: 4,
    },
    propType: {
      fontSize: fontSize.xs,
      color: colors.textSecondary,
      fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
      marginBottom: 4,
    },
    propDescription: {
      fontSize: fontSize.sm,
      color: colors.text,
    },
    propRequired: {
      fontSize: fontSize.xs,
      color: colors.error,
      marginLeft: spacing.xs,
    },
    propDefault: {
      fontSize: fontSize.xs,
      color: colors.textSecondary,
      marginTop: 4,
    },
  });

  const renderPreview = () => {
    switch (component.slug) {
      case "button":
        return (
          <View>
            <Text style={styles.sectionTitle}>Variantes</Text>
            <View style={styles.previewBox}>
              <View style={styles.previewRow}>
                <Button onPress={() => {}}>Primary</Button>
                <Button variant="secondary" onPress={() => {}}>
                  Secondary
                </Button>
              </View>
              <View style={styles.previewRow}>
                <Button variant="outline" onPress={() => {}}>
                  Outline
                </Button>
                <Button variant="ghost" onPress={() => {}}>
                  Ghost
                </Button>
              </View>
            </View>
            <View style={{ height: spacing.md }} />
            <Text style={styles.sectionTitle}>Tamanhos</Text>
            <View style={styles.previewBox}>
              <View style={styles.previewRow}>
                <Button size="sm" onPress={() => {}}>
                  Small
                </Button>
                <Button size="md" onPress={() => {}}>
                  Medium
                </Button>
                <Button size="lg" onPress={() => {}}>
                  Large
                </Button>
              </View>
            </View>
            <View style={{ height: spacing.md }} />
            <Text style={styles.sectionTitle}>Estados</Text>
            <View style={styles.previewBox}>
              <View style={styles.previewRow}>
                <Button loading onPress={() => {}}>
                  Loading
                </Button>
                <Button disabled onPress={() => {}}>
                  Disabled
                </Button>
              </View>
            </View>
          </View>
        );
      case "card":
        return (
          <View>
            <Text style={styles.sectionTitle}>Card básico</Text>
            <Card>
              <Text style={{ color: colors.text, fontWeight: "600" }}>
                Título do Card
              </Text>
              <Text
                style={{ color: colors.textSecondary, marginTop: spacing.xs }}
              >
                Este é um exemplo de conteúdo dentro de um card.
              </Text>
            </Card>
            <View style={{ height: spacing.md }} />
            <Text style={styles.sectionTitle}>Card clicável</Text>
            <Card onPress={() => {}}>
              <Text style={{ color: colors.text, fontWeight: "600" }}>
                Card Interativo
              </Text>
              <Text
                style={{ color: colors.textSecondary, marginTop: spacing.xs }}
              >
                Clique para interagir
              </Text>
            </Card>
          </View>
        );
      case "badge":
        return (
          <View>
            <Text style={styles.sectionTitle}>Variantes</Text>
            <View style={styles.previewBox}>
              <View style={styles.previewRow}>
                <Badge>Default</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
              </View>
              <View style={styles.previewRow}>
                <Badge variant="error">Error</Badge>
                <Badge variant="info">Info</Badge>
              </View>
            </View>
          </View>
        );
      case "avatar":
        return (
          <View>
            <Text style={styles.sectionTitle}>Tamanhos</Text>
            <View style={styles.previewBox}>
              <View style={styles.previewRow}>
                <Avatar size="sm" name="John Doe" />
                <Avatar size="md" name="Jane Smith" />
                <Avatar size="lg" name="Bob Wilson" />
              </View>
            </View>
          </View>
        );
      case "text-input":
        return (
          <View>
            <Text style={styles.sectionTitle}>Estados</Text>
            <View style={{ gap: spacing.md }}>
              <CustomTextInput label="Nome" placeholder="Digite seu nome" />
              <CustomTextInput
                label="Email"
                placeholder="email@exemplo.com"
                leftIcon="mail-outline"
              />
              <CustomTextInput
                label="Senha"
                placeholder="••••••••"
                secureTextEntry
              />
              <CustomTextInput
                label="Com erro"
                placeholder="..."
                error="Campo obrigatório"
              />
            </View>
          </View>
        );
      case "switch":
        return (
          <View>
            <Text style={styles.sectionTitle}>Exemplos</Text>
            <View style={{ gap: spacing.md }}>
              <Switch
                value={true}
                onValueChange={() => {}}
                label="Notificações ativadas"
              />
              <Switch
                value={false}
                onValueChange={() => {}}
                label="Modo escuro"
              />
              <Switch
                value={true}
                onValueChange={() => {}}
                label="Desabilitado"
                disabled
              />
            </View>
          </View>
        );
      case "spinner":
        return (
          <View>
            <Text style={styles.sectionTitle}>Tamanhos</Text>
            <View style={styles.previewBox}>
              <View style={styles.previewRow}>
                <View style={{ alignItems: "center" }}>
                  <Spinner size="sm" />
                  <Text
                    style={{
                      color: colors.textSecondary,
                      fontSize: fontSize.xs,
                      marginTop: spacing.xs,
                    }}
                  >
                    Small
                  </Text>
                </View>
                <View style={{ alignItems: "center" }}>
                  <Spinner size="md" />
                  <Text
                    style={{
                      color: colors.textSecondary,
                      fontSize: fontSize.xs,
                      marginTop: spacing.xs,
                    }}
                  >
                    Medium
                  </Text>
                </View>
                <View style={{ alignItems: "center" }}>
                  <Spinner size="lg" />
                  <Text
                    style={{
                      color: colors.textSecondary,
                      fontSize: fontSize.xs,
                      marginTop: spacing.xs,
                    }}
                  >
                    Large
                  </Text>
                </View>
              </View>
            </View>
          </View>
        );
      case "divider":
        return (
          <View>
            <Text style={styles.sectionTitle}>Exemplos</Text>
            <Card>
              <Text style={{ color: colors.text }}>Conteúdo acima</Text>
              <Divider />
              <Text style={{ color: colors.text }}>Conteúdo abaixo</Text>
              <Divider label="OU" />
              <Text style={{ color: colors.text }}>Mais conteúdo</Text>
            </Card>
          </View>
        );
      case "calendar":
        return (
          <CalendarPreview colors={colors} spacing={spacing} styles={styles} />
        );
      default:
        return (
          <View style={styles.previewBox}>
            <Text style={{ color: colors.textSecondary }}>
              Preview não disponível
            </Text>
          </View>
        );
    }
  };

  const renderCode = () => (
    <View style={styles.codeContainer}>
      <View style={styles.codeHeader}>
        <Text style={styles.codeHeaderText}>Exemplo de uso</Text>
        <TouchableOpacity style={styles.copyButton} onPress={handleCopyCode}>
          <Ionicons
            name={copied ? "checkmark" : "copy-outline"}
            size={16}
            color={copied ? colors.success : colors.textSecondary}
          />
          <Text
            style={[
              styles.copyText,
              { color: copied ? colors.success : colors.textSecondary },
            ]}
          >
            {copied ? "Copiado!" : "Copiar"}
          </Text>
        </TouchableOpacity>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.codeContent}>
          <Text style={styles.codeText}>{component.code}</Text>
        </View>
      </ScrollView>
    </View>
  );

  const renderProps = () => {
    if (!component.props || component.props.length === 0) {
      return (
        <View style={styles.previewBox}>
          <Text style={{ color: colors.textSecondary }}>
            Nenhuma prop documentada
          </Text>
        </View>
      );
    }

    return (
      <View style={styles.propsTable}>
        {component.props.map((prop, index) => (
          <View
            key={prop.name}
            style={[
              styles.propRow,
              index === component.props!.length - 1 && { borderBottomWidth: 0 },
            ]}
          >
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Text style={styles.propName}>{prop.name}</Text>
              {prop.required && (
                <Text style={styles.propRequired}>*required</Text>
              )}
            </View>
            <Text style={styles.propType}>{prop.type}</Text>
            <Text style={styles.propDescription}>{prop.description}</Text>
            {prop.defaultValue && (
              <Text style={styles.propDefault}>
                Default: {prop.defaultValue}
              </Text>
            )}
          </View>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>{component.name}</Text>
          <Text style={styles.headerSubtitle}>
            {categoryLabels[component.category]}
          </Text>
        </View>
      </View>

      <View style={styles.tabsContainer}>
        {(["preview", "code", "props"] as TabType[]).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tab,
              {
                backgroundColor:
                  activeTab === tab ? colors.primary : "transparent",
              },
            ]}
            onPress={() => setActiveTab(tab)}
          >
            <Text
              style={[
                styles.tabText,
                { color: activeTab === tab ? "#FFFFFF" : colors.textSecondary },
              ]}
            >
              {tab === "preview"
                ? "Preview"
                : tab === "code"
                ? "Código"
                : "Props"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={{ marginBottom: spacing.md }}>
          <Text style={{ color: colors.text, lineHeight: fontSize.md * 1.5 }}>
            {component.description}
          </Text>
        </Card>

        {activeTab === "preview" && renderPreview()}
        {activeTab === "code" && renderCode()}
        {activeTab === "props" && renderProps()}

        <View style={{ height: spacing.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}
