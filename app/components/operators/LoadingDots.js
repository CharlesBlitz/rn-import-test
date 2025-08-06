import React, {useRef, useEffect, useCallback} from 'react';
import {View, Animated, StyleSheet} from 'react-native';
import {scale} from '../../config/CommonStyles';
import colors from '../../config/colors';
import Sound from 'react-native-sound';

// Настройка звука
Sound.setCategory('Playback');

export const LoadingDots = ({width = '60%', isSoundPlaying = false}) => {
  const dot1Scale = useRef(new Animated.Value(0)).current;
  const dot2Scale = useRef(new Animated.Value(0)).current;
  const dot3Scale = useRef(new Animated.Value(0)).current;

  const sound = useRef(
    new Sound('request_operator.mp3', Sound.MAIN_BUNDLE, error => {
      if (error) {
        console.log('Failed to load sound', error);
      } else {
        sound.setVolume(1.0);
      }
    }),
  ).current;

  const playSound = useCallback(() => {
    if (sound !== null && isSoundPlaying) {
      sound.play(success => {
        if (!success) {
          console.log('Playback failed');
        }
      });
    }
  }, [sound]);

  const startSoundLoop = useCallback(() => {
    // Настраиваем таймер для воспроизведения звука в ритме анимации
    const soundInterval = setInterval(() => {
      playSound();
    }, 2000); // Период в миллисекундах, соответствующий длительности одной итерации анимации

    return () => clearInterval(soundInterval); // Очищаем интервал при размонтировании
  }, [playSound]);

  useEffect(() => {
    const animateDots = Animated.sequence([
      Animated.timing(dot1Scale, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(dot1Scale, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(dot2Scale, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(dot2Scale, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(dot3Scale, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(dot3Scale, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]);

    const loopAnimation = Animated.loop(animateDots);

    // Начало анимации и звука
    loopAnimation.start();
    const stopSoundLoop = startSoundLoop();

    // Остановка анимации и звука при размонтировании компонента
    return () => {
      loopAnimation.stop();
      stopSoundLoop();
      sound.release(); // Освобождение ресурсов звука
    };
  }, [dot1Scale, dot2Scale, dot3Scale, startSoundLoop, sound]);

  const dotScale1 = dot1Scale.interpolate({
    inputRange: [0, 1],
    outputRange: [0.5, 1.5],
  });

  const dotScale2 = dot2Scale.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 2],
  });

  const dotScale3 = dot3Scale.interpolate({
    inputRange: [0, 1],
    outputRange: [1.5, 2.5],
  });

  return (
    <View style={[styles.container, {width}]}>
      <Animated.View style={[styles.dot, {transform: [{scale: dotScale1}]}]} />
      <Animated.View style={[styles.dot, {transform: [{scale: dotScale2}]}]} />
      <Animated.View style={[styles.dot, {transform: [{scale: dotScale3}]}]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20 * scale,
  },
  dot: {
    backgroundColor: colors.green,
    width: 6 * scale,
    height: 6 * scale,
    borderRadius: 3 * scale,
    marginHorizontal: 3 * scale,
  },
});
