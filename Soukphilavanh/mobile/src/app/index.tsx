import '@/global.css';

import { useState } from 'react';
import { Platform, Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { lessons, upcomingLessons } from '@/lessons';
import { C } from '@/ui/palette';

const WIDE = 900;
const EDGE = 3;

const display = Platform.select({ web: "'Bricolage Grotesque', system-ui, sans-serif", default: undefined });
const mono = Platform.select({ web: "'Space Mono', ui-monospace, monospace", ios: 'Menlo', default: 'monospace' });

const block = (offset = 5) => ({
  borderWidth: EDGE,
  borderColor: C.ink,
  boxShadow: `${offset}px ${offset}px 0px ${C.ink}`,
});

/**
 * Pop Block: flat colour, thick outlines, hard shadows.
 * Lessons are folder tabs; the open folder holds the examples.
 */
export default function LessonsScreen() {
  const { width } = useWindowDimensions();
  const wide = width >= WIDE;

  const [lessonId, setLessonId] = useState(lessons[0].id);
  const [exampleId, setExampleId] = useState<string | null>(null);

  const lesson = lessons.find((l) => l.id === lessonId)!;
  // Wide layout always shows an example; narrow layout shows the list until one is tapped.
  const example = lesson.examples.find((e) => e.id === exampleId) ?? (wide ? lesson.examples[0] : undefined);

  const pickLesson = (id: number) => {
    setLessonId(id);
    setExampleId(null);
  };

  const title = (
    <View style={{ alignSelf: 'flex-start', transform: [{ rotate: '-1.5deg' }] }}>
      <View style={{ ...block(4), backgroundColor: C.bg2, paddingHorizontal: 14, paddingVertical: 4 }}>
        <Text style={{ fontFamily: display, fontSize: wide ? 40 : 32, fontWeight: '800', color: C.ink, letterSpacing: -1 }}>
          Soukphilavanh&apos;s HybridApp
        </Text>
      </View>
    </View>
  );

  const folderTabs = (
    <View style={{ flexDirection: 'row', gap: 6, zIndex: 2, alignItems: 'flex-end', flexWrap: 'wrap' }}>
      {lessons.map((l) => {
        const active = l.id === lessonId;
        return (
          <Pressable
            key={l.id}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onPress={() => pickLesson(l.id)}
            style={{
              borderWidth: EDGE,
              borderBottomWidth: active ? 0 : EDGE,
              borderColor: C.ink,
              borderTopLeftRadius: 14,
              borderTopRightRadius: 14,
              backgroundColor: active ? C.accent : C.surface,
              paddingHorizontal: 16,
              paddingTop: active ? 12 : 8,
              paddingBottom: active ? 12 + EDGE : 8,
              marginBottom: -EDGE,
            }}>
            <Text style={{ fontFamily: display, fontWeight: '800', fontSize: 15, color: active ? '#fff' : C.ink }}>
              Lesson {l.id}
            </Text>
          </Pressable>
        );
      })}
      {upcomingLessons.map((n) => (
        <View key={n} style={{ paddingHorizontal: 12, paddingVertical: 8 }}>
          <Text style={{ fontFamily: display, color: C.muted }}>Lesson {n} (soon)</Text>
        </View>
      ))}
    </View>
  );

  const list = (
    <View style={{ gap: 14 }}>
      <Text style={{ fontFamily: display, fontSize: 24, fontWeight: '800', color: C.ink, letterSpacing: -0.5 }}>
        {lesson.title}
      </Text>
      {lesson.examples.map((e, i) => {
        const active = wide && example?.id === e.id;
        return (
          <Pressable
            key={e.id}
            accessibilityRole="button"
            onPress={() => setExampleId(e.id)}
            style={({ pressed }) => ({
              ...block(pressed ? 1 : 4),
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
              padding: 12,
              backgroundColor: active ? C.bg2 : C.surface,
              transform: pressed ? [{ translateX: 3 }, { translateY: 3 }] : [],
            })}>
            <View
              style={{
                width: 36,
                height: 36,
                borderWidth: EDGE,
                borderColor: C.ink,
                backgroundColor: active ? C.surface : C.accentSoft,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Text style={{ fontFamily: mono, fontWeight: '700', color: C.ink }}>{i + 1}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: display, fontSize: 17, fontWeight: '700', color: C.ink }}>{e.title}</Text>
              {!wide && (
                <Text style={{ fontFamily: display, color: C.soft, marginTop: 2, lineHeight: 20 }}>{e.description}</Text>
              )}
            </View>
          </Pressable>
        );
      })}
    </View>
  );

  const exampleView = example && (
    <View style={example.ownsScroll ? { flex: 1 } : undefined}>
      {!wide && (
        <Pressable
          accessibilityRole="button"
          onPress={() => setExampleId(null)}
          style={{ ...block(3), alignSelf: 'flex-start', backgroundColor: C.bg2, paddingHorizontal: 12, paddingVertical: 6, marginBottom: 18 }}>
          <Text style={{ fontFamily: display, fontWeight: '800', color: C.ink }}>Back to Lesson {lesson.id}</Text>
        </Pressable>
      )}
      <Text style={{ fontFamily: display, fontSize: wide ? 38 : 30, fontWeight: '800', color: C.ink, letterSpacing: -1 }}>
        {example.title}
      </Text>
      <Text
        style={{
          fontFamily: display,
          fontSize: 16,
          lineHeight: 24,
          color: C.soft,
          marginTop: 6,
          marginBottom: 22,
          maxWidth: 560,
        }}>
        {example.description}
      </Text>
      <example.Component />
    </View>
  );

  const shell = { flex: 1, backgroundColor: C.bg } as const;
  const panel = { ...block(7), backgroundColor: C.surface, borderTopLeftRadius: 0 } as const;

  if (wide) {
    return (
      <SafeAreaView style={shell}>
        <View style={{ flex: 1, padding: 32, gap: 22 }}>
          {title}
          <View style={{ flex: 1 }}>
            {folderTabs}
            <View style={{ ...panel, flex: 1, flexDirection: 'row', marginRight: 7, marginBottom: 7 }}>
              <ScrollView
                style={{ width: 380, flexGrow: 0, borderRightWidth: EDGE, borderRightColor: C.ink }}
                contentContainerStyle={{ padding: 24 }}>
                {list}
              </ScrollView>
              {example?.ownsScroll ? (
                <View style={{ flex: 1, padding: 32 }}>{exampleView}</View>
              ) : (
                <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 32 }}>
                  {exampleView}
                </ScrollView>
              )}
            </View>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  if (example?.ownsScroll) {
    return (
      <SafeAreaView style={{ ...shell, padding: 20 }}>
        {exampleView}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={shell}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 36, gap: 22 }}>
        {title}
        <View>
          {folderTabs}
          <View style={{ ...panel, padding: 18, marginRight: 7 }}>{example ? exampleView : list}</View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
