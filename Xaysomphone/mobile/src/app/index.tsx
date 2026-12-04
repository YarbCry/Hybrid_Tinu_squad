import '@/global.css';

import { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { lessons, upcomingLessons } from '@/lessons';
import type { Lesson } from '@/lessons/types';

const WIDE = 900;

// iOS system look: SF font, grouped background, hairline separators, system blue.
const font = Platform.select({
  web: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', system-ui, sans-serif",
  default: undefined,
});
const BLUE = '#007AFF';
const LABEL = '#000000';
const SECONDARY = '#8E8E93';
const GROUPED_BG = '#F2F2F7';
const SEPARATOR = '#C6C6C8';
const HAIRLINE = StyleSheet.hairlineWidth;

// Pride colours show up as the little icon squares, like the Settings app.
const ICONS = ['#FF3B30', '#FF9500', '#FFCC00', '#34C759', '#007AFF', '#AF52DE'];

function Segmented({ value, onChange }: { value: number; onChange: (id: number) => void }) {
  return (
    <View
      accessibilityRole="tablist"
      style={{ flexDirection: 'row', padding: 2, borderRadius: 9, backgroundColor: 'rgba(118,118,128,0.12)' }}>
      {lessons.map((l) => {
        const on = l.id === value;
        return (
          <Pressable
            key={l.id}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            onPress={() => onChange(l.id)}
            style={{
              flex: 1,
              height: 32,
              borderRadius: 7,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: on ? '#fff' : 'transparent',
              boxShadow: on ? '0px 3px 8px rgba(0,0,0,0.12), 0px 3px 1px rgba(0,0,0,0.04)' : 'none',
            }}>
            <Text style={{ fontFamily: font, fontSize: 13, fontWeight: on ? '600' : '500', color: LABEL }}>{`Lesson ${l.id}`}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function GroupedList({
  lesson,
  selectedId,
  onSelect,
  showDescription,
}: {
  lesson: Lesson;
  selectedId?: string;
  onSelect: (id: string) => void;
  showDescription: boolean;
}) {
  return (
    <View style={{ backgroundColor: '#fff', borderRadius: 10, overflow: 'hidden' }}>
      {lesson.examples.map((e, i) => {
        const last = i === lesson.examples.length - 1;
        const selected = selectedId === e.id;
        return (
          <Pressable
            key={e.id}
            accessibilityRole="button"
            onPress={() => onSelect(e.id)}
            style={({ pressed }) => ({
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
              minHeight: 52,
              paddingVertical: 10,
              paddingLeft: 16,
              paddingRight: 12,
              backgroundColor: selected ? 'rgba(0,122,255,0.12)' : pressed ? '#D1D1D6' : '#fff',
            })}>
            <View
              style={{
                width: 30,
                height: 30,
                borderRadius: 7,
                backgroundColor: ICONS[i % ICONS.length],
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Text style={{ fontFamily: font, fontSize: 16, fontWeight: '600', color: '#fff' }}>{i + 1}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: font, fontSize: 17, color: selected ? BLUE : LABEL }}>{e.title}</Text>
              {showDescription && (
                <Text style={{ fontFamily: font, fontSize: 13, lineHeight: 18, color: SECONDARY, marginTop: 1 }}>{e.description}</Text>
              )}
            </View>
            <Text style={{ fontSize: 22, lineHeight: 24, color: '#C4C4C7', fontWeight: '600' }}>›</Text>
            {!last && (
              <View style={{ position: 'absolute', left: 58, right: 0, bottom: 0, height: HAIRLINE, backgroundColor: SEPARATOR }} />
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

function NavBar({ title, back, onBack }: { title: string; back?: string; onBack?: () => void }) {
  return (
    <View
      style={{
        minHeight: 44,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 8,
        backgroundColor: 'rgba(249,249,249,0.94)',
        borderBottomWidth: HAIRLINE,
        borderBottomColor: SEPARATOR,
      }}>
      {back && (
        <Pressable
          accessibilityRole="button"
          onPress={onBack}
          style={{ position: 'absolute', left: 8, minHeight: 44, justifyContent: 'center', paddingRight: 12 }}>
          <Text style={{ fontFamily: font, fontSize: 17, color: BLUE }}>{`‹ ${back}`}</Text>
        </Pressable>
      )}
      <Text numberOfLines={1} style={{ fontFamily: font, fontSize: 17, fontWeight: '600', color: LABEL, maxWidth: '60%' }}>
        {title}
      </Text>
    </View>
  );
}

/**
 * Looks and behaves like an iOS app: large title, segmented control, inset grouped lists,
 * a back-button navigation bar, and a split view on wide screens.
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

  const detail = example && (
    <View style={example.ownsScroll ? { flex: 1 } : undefined}>
      <Text style={{ fontFamily: font, fontSize: 28, fontWeight: '700', color: LABEL, letterSpacing: 0.3 }}>{example.title}</Text>
      <Text style={{ fontFamily: font, fontSize: 15, lineHeight: 21, color: SECONDARY, marginTop: 4, marginBottom: 20, maxWidth: 560 }}>
        {example.description}
      </Text>
      <example.Component />
    </View>
  );

  const shell = { flex: 1, backgroundColor: GROUPED_BG } as const;

  const brandLine = (
    <Text style={{ fontFamily: font, fontSize: 13, color: SECONDARY }}>Xaysomphone&apos;s HybridApp</Text>
  );

  if (wide) {
    return (
      <SafeAreaView style={shell}>
        <View style={{ flex: 1, flexDirection: 'row' }}>
          <ScrollView
            style={{ width: 360, flexGrow: 0, borderRightWidth: HAIRLINE, borderRightColor: SEPARATOR }}
            contentContainerStyle={{ padding: 16, gap: 16 }}>
            <View style={{ paddingTop: 8, gap: 2 }}>
              {brandLine}
              <Text style={{ fontFamily: font, fontSize: 34, fontWeight: '700', color: LABEL, letterSpacing: 0.4 }}>Lessons</Text>
            </View>
            <Segmented value={lessonId} onChange={pickLesson} />
            <View style={{ gap: 8 }}>
              <Text style={{ fontFamily: font, fontSize: 13, color: SECONDARY, paddingLeft: 16 }}>{lesson.title}</Text>
              <GroupedList lesson={lesson} selectedId={example?.id} onSelect={setExampleId} showDescription={false} />
              {upcomingLessons.length > 0 && (
                <Text style={{ fontFamily: font, fontSize: 13, color: SECONDARY, paddingLeft: 16 }}>
                  {`More lessons coming: ${upcomingLessons.join(', ')}`}
                </Text>
              )}
            </View>
          </ScrollView>
          <View style={{ flex: 1, backgroundColor: GROUPED_BG }}>
            <NavBar title={example?.title ?? lesson.title} />
            {example?.ownsScroll ? (
              <View style={{ flex: 1, padding: 24 }}>{detail}</View>
            ) : (
              <ScrollView contentContainerStyle={{ padding: 24 }}>{detail}</ScrollView>
            )}
          </View>
        </View>
      </SafeAreaView>
    );
  }

  if (example) {
    return (
      <SafeAreaView style={shell}>
        <NavBar title={example.title} back={`Lesson ${lesson.id}`} onBack={() => setExampleId(null)} />
        {example.ownsScroll ? (
          <View style={{ flex: 1, padding: 16 }}>{detail}</View>
        ) : (
          <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>{detail}</ScrollView>
        )}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={shell}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40, gap: 16 }}>
        <View style={{ paddingTop: 8, gap: 2 }}>
          {brandLine}
          <Text style={{ fontFamily: font, fontSize: 34, fontWeight: '700', color: LABEL, letterSpacing: 0.4 }}>Lessons</Text>
        </View>
        <Segmented value={lessonId} onChange={pickLesson} />
        <View style={{ gap: 8 }}>
          <Text style={{ fontFamily: font, fontSize: 13, color: SECONDARY, paddingLeft: 16 }}>{lesson.title}</Text>
          <GroupedList lesson={lesson} onSelect={setExampleId} showDescription />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
