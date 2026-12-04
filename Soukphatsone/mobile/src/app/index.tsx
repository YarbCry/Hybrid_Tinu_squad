import '@/global.css';

import { useState } from 'react';
import { Platform, Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { lessons, upcomingLessons } from '@/lessons';
import { C } from '@/ui/palette';

const WIDE = 900;

const display = Platform.select({ web: "'Fraunces', Georgia, serif", ios: 'Georgia', default: 'serif' });
const body = Platform.select({ web: "'Nunito', system-ui, sans-serif", default: undefined });

// Every lesson gets its own colour; the header band and the lists take it on when you open the lesson.
const HUES = [
  { solid: '#D81B7A', tint: '#FFE3EF' }, // pink
  { solid: '#D9480F', tint: '#FFE8D6' }, // tangerine
  { solid: '#7C3AED', tint: '#EEE6FF' }, // violet
  { solid: '#0F766E', tint: '#D5F5EF' }, // teal
];

/**
 * Candy Shop: a colourful, friendly take on the lessons screen.
 * A bold header band changes colour with each lesson; examples are soft rounded cards.
 */
export default function LessonsScreen() {
  const { width } = useWindowDimensions();
  const wide = width >= WIDE;

  const [lessonId, setLessonId] = useState(lessons[0].id);
  const [exampleId, setExampleId] = useState<string | null>(null);

  const lessonIndex = lessons.findIndex((l) => l.id === lessonId);
  const lesson = lessons[lessonIndex];
  const hue = HUES[lessonIndex % HUES.length];
  // Wide layout always shows an example; narrow layout shows the list until one is tapped.
  const example = lesson.examples.find((e) => e.id === exampleId) ?? (wide ? lesson.examples[0] : undefined);

  const pickLesson = (id: number) => {
    setLessonId(id);
    setExampleId(null);
  };

  const band = (
    <View
      style={{
        backgroundColor: hue.solid,
        overflow: 'hidden',
        borderBottomLeftRadius: 36,
        borderBottomRightRadius: 36,
        paddingHorizontal: wide ? 40 : 20,
        paddingTop: wide ? 28 : 16,
        paddingBottom: 22,
      }}>
      <View style={{ position: 'absolute', right: -40, top: -50, width: 190, height: 190, borderRadius: 95, backgroundColor: 'rgba(255,255,255,0.16)' }} />
      <View style={{ position: 'absolute', right: 120, top: 40, width: 70, height: 70, borderRadius: 35, backgroundColor: 'rgba(255,255,255,0.14)' }} />
      <View style={{ position: 'absolute', left: -30, bottom: -40, width: 110, height: 110, borderRadius: 55, backgroundColor: 'rgba(255,255,255,0.12)' }} />
      <Text style={{ fontFamily: display, fontWeight: '800', fontSize: wide ? 40 : 30, lineHeight: wide ? 46 : 36, color: '#fff', letterSpacing: -0.5 }}>
        Soukphatsone&apos;s HybridApp
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginTop: 16, flexGrow: 0 }}
        contentContainerStyle={{ gap: 10 }}>
        {lessons.map((l) => {
          const active = l.id === lessonId;
          return (
            <Pressable
              key={l.id}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              onPress={() => pickLesson(l.id)}
              style={{
                paddingHorizontal: 18,
                paddingVertical: 10,
                borderRadius: 999,
                backgroundColor: active ? '#fff' : 'rgba(255,255,255,0.22)',
              }}>
              <Text style={{ fontFamily: body, fontWeight: '800', fontSize: 15, color: active ? hue.solid : '#fff' }}>
                Lesson {l.id}
              </Text>
            </Pressable>
          );
        })}
        {upcomingLessons.map((n) => (
          <View key={n} style={{ paddingHorizontal: 14, paddingVertical: 10 }}>
            <Text style={{ fontFamily: body, color: 'rgba(255,255,255,0.7)' }}>Lesson {n} (soon)</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );

  const list = (
    <View style={{ gap: 12 }}>
      <Text style={{ fontFamily: display, fontWeight: '800', fontSize: 26, color: C.ink }}>{lesson.title}</Text>
      {lesson.examples.map((e, i) => {
        const active = wide && example?.id === e.id;
        return (
          <Pressable
            key={e.id}
            accessibilityRole="button"
            onPress={() => setExampleId(e.id)}
            style={({ pressed }) => ({
              flexDirection: 'row',
              alignItems: 'center',
              gap: 14,
              padding: 14,
              borderRadius: 24,
              backgroundColor: active ? hue.tint : pressed ? hue.tint : '#fff',
              borderWidth: 2,
              borderColor: active ? hue.solid : '#fff',
              boxShadow: `0px 6px 16px ${hue.solid}22`,
            })}>
            <View
              style={{
                width: 42,
                height: 42,
                borderRadius: 21,
                backgroundColor: hue.solid,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Text style={{ fontFamily: body, fontWeight: '800', fontSize: 17, color: '#fff' }}>{i + 1}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: body, fontWeight: '800', fontSize: 17, color: C.ink }}>{e.title}</Text>
              {!wide && (
                <Text style={{ fontFamily: body, color: C.soft, marginTop: 2, lineHeight: 20 }}>{e.description}</Text>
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
          style={{
            alignSelf: 'flex-start',
            paddingHorizontal: 16,
            paddingVertical: 8,
            borderRadius: 999,
            backgroundColor: hue.tint,
            marginBottom: 16,
          }}>
          <Text style={{ fontFamily: body, fontWeight: '800', color: hue.solid }}>Back to Lesson {lesson.id}</Text>
        </Pressable>
      )}
      <Text style={{ fontFamily: display, fontWeight: '800', fontSize: wide ? 42 : 32, color: hue.solid, letterSpacing: -0.5 }}>
        {example.title}
      </Text>
      <Text
        style={{
          fontFamily: body,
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

  if (wide) {
    return (
      <SafeAreaView style={shell}>
        {band}
        <View style={{ flex: 1, flexDirection: 'row' }}>
          <ScrollView style={{ width: 400, flexGrow: 0 }} contentContainerStyle={{ padding: 32 }}>
            {list}
          </ScrollView>
          {example?.ownsScroll ? (
            <View style={{ flex: 1, padding: 40 }}>{exampleView}</View>
          ) : (
            <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 40, maxWidth: 860 }}>
              {exampleView}
            </ScrollView>
          )}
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
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        {band}
        <View style={{ padding: 20 }}>{example ? exampleView : list}</View>
      </ScrollView>
    </SafeAreaView>
  );
}
