import { useRef, useState } from 'react';
import { router } from 'expo-router';
import {
  Animated,
  Dimensions,
  FlatList,
  Pressable,
  Text,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';

const { width } = Dimensions.get('window');
const AnimatedFlatList = Animated.createAnimatedComponent(FlatList<Slide>);

type Slide = {
  id: string;
  title: string;
  subtitle: string;
  metric: string;
};

const slides: Slide[] = [
  {
    id: '1',
    title: 'Push Up',
    subtitle: 'Tracks any exercise',
    metric: '10 REPS',
  },
  {
    id: '2',
    title: 'Build Strength',
    subtitle: 'Personal plans to keep you consistent every day',
    metric: '30 MIN',
  },
  {
    id: '3',
    title: 'Stay Focused',
    subtitle: 'Simple progress insights to help you improve',
    metric: '7 DAYS',
  },
];

export default function Index() {
  const listRef = useRef<FlatList<Slide>>(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  const [activeIndex, setActiveIndex] = useState(0);

  const onMomentumEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const nextIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setActiveIndex(nextIndex);
  };

  const onGetStarted = () => {
    router.push('/login');
  };

  return (
    <View className="flex-1 bg-white">
      <AnimatedFlatList
        ref={listRef}
        data={slides}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
          useNativeDriver: true,
        })}
        onMomentumScrollEnd={onMomentumEnd}
        renderItem={({ item, index }) => {
          const inputRange = [(index - 1) * width, index * width, (index + 1) * width];
          const titleOpacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.15, 1, 0.15],
            extrapolate: 'clamp',
          });
          const titleTranslateY = scrollX.interpolate({
            inputRange,
            outputRange: [18, 0, 18],
            extrapolate: 'clamp',
          });
          const heroScale = scrollX.interpolate({
            inputRange,
            outputRange: [0.92, 1, 0.92],
            extrapolate: 'clamp',
          });
          const heroTranslateY = scrollX.interpolate({
            inputRange,
            outputRange: [20, 0, 20],
            extrapolate: 'clamp',
          });
          const bodyOpacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.35, 1, 0.35],
            extrapolate: 'clamp',
          });

          return (
            <View style={{ width }} className="flex-1 items-center justify-center px-7">
              <Animated.Text
                className="text-center text-[78px] font-extrabold tracking-wide text-neutral-100"
                style={[{ opacity: titleOpacity, transform: [{ translateY: titleTranslateY }] }]}>
                {item.title.toUpperCase()}
              </Animated.Text>

              <Animated.View
                className="mt-4 h-[300px] items-center justify-center"
                style={[{ transform: [{ scale: heroScale }, { translateY: heroTranslateY }] }]}>
                <Animated.View
                  style={{
                    position: 'absolute',
                    bottom: 24,
                    width: 240,
                    height: 120,
                    borderBottomLeftRadius: 140,
                    borderBottomRightRadius: 140,
                    borderTopWidth: 0,
                    borderWidth: 16,
                    borderColor: '#1f1f1f',
                  }}
                />
                <View className="h-[220px] w-[190px] items-center justify-center rounded-[20px] bg-neutral-200">
                  <Text className="text-4xl font-bold tracking-[2px] text-neutral-700">FIT</Text>
                </View>
              </Animated.View>

              <Animated.View className="items-center" style={{ opacity: bodyOpacity }}>
                <Text className="mt-2 text-center text-4xl font-extrabold text-neutral-900">{item.metric}</Text>
                <Text className="mt-3.5 text-center text-[34px] font-bold text-neutral-900">
                  {item.subtitle}
                </Text>
                <Text className="mt-2.5 max-w-[300px] text-center text-[17px] leading-6 text-neutral-600">
                  We take fitness tracking beyond running and cycling with clear progress.
                </Text>
              </Animated.View>
            </View>
          );
        }}
      />

      <View className="gap-4 px-7 pb-9">
        <View className="flex-row self-center">
          {slides.map((slide, index) => (
            <Animated.View
              key={slide.id}
              style={[
                {
                  width: 26,
                  height: 4,
                  borderRadius: 20,
                  marginHorizontal: 4,
                  backgroundColor: '#1b1b1b',
                },
                {
                  opacity: scrollX.interpolate({
                    inputRange: [(index - 1) * width, index * width, (index + 1) * width],
                    outputRange: [0.35, 1, 0.35],
                    extrapolate: 'clamp',
                  }),
                  transform: [
                    {
                      scaleX: scrollX.interpolate({
                        inputRange: [(index - 1) * width, index * width, (index + 1) * width],
                        outputRange: [1, 1.35, 1],
                        extrapolate: 'clamp',
                      }),
                    },
                  ],
                },
              ]}
            />
          ))}
        </View>

        {activeIndex === slides.length - 1 ? (
          <Pressable className="items-center rounded-2xl bg-neutral-900 py-3.5" onPress={onGetStarted}>
            <Text className="text-base font-bold text-white">Get Started</Text>
          </Pressable>
        ) : (
          <Pressable
            className="items-center py-2.5"
            onPress={() => listRef.current?.scrollToIndex({ index: slides.length - 1, animated: true })}>
            <Text className="text-[15px] font-semibold text-neutral-500">Skip</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

