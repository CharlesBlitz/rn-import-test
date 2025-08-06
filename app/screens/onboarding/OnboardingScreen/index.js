import React, { useState, useRef, useCallback, useEffect, useMemo } from "react";
import {
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  Image,
  StyleSheet,
  ImageBackground,
} from "react-native";
// import AsyncStorage from '@react-native-async-storage/async-storage';
import Carousel, { Pagination } from "react-native-snap-carousel";
import { useNavigation } from "@react-navigation/core";

import AphidLogoWhite from "../../../assets/icons/aphidTextLogoWhite";
import AphIDLogoLargeSVG from "../../../assets/icons/aphIDLogoLarge";

import Images from "../../../config/images";
import routes from "../../../navigation/routes";
import { getDataStorage, storeDataStorage } from "../../../utils/functions";

import styles from "./styles";
import { ScreenWidth, scale } from "../../../config/CommonStyles";
import colors from "../../../config/colors";

const carouselItems = [
  {
    // image: BotSVG,
    backgroundImage: Images.onboarding_1,
    style: styles.botImage,
    title: ["What is AI?"],
    text: [
      `Artificial Intelligence (AI) is a technology ${"\n"}that mimics human behavior.${"\n"}${"\n"}${"\n"}A bot is a software application that runs${"\n"}tasks for you automatically on the Internet.${"\n"}We call them Clones. `,
    ],
    type: "svg",
  },
  {
    // image: CloningSVG,
    backgroundImage: Images.onboarding_2,
    style: styles.cloningImage,
    title: ["THE FUTURE OF WORK"],
    text: [
      "Set your life and business on autopilot with\n",
      "digital Al workers. Save time and earn money\n",
      "by allowing automated Al workers to complete\n",
      "digital tasks on your behalf.",
    ],
    type: "svg",
  },
  {
    backgroundImage: Images.onboarding_3,
    // image: ApteraIcoSVG,
    style: styles.apteraImage,
    title: ["WHAT CAN MY APHID CLONES DO?"],
    text: [
      `Use your AI clones for various online tasks${"\n"}like automated writing, customer support on${"\n"}your website, automated trading, and more.${"\n"}Select pre-built AI tools from the Network.${"\n"}No coding experience required. `,
    ],
    type: "svg",
  },
  {
    backgroundImage: Images.onboarding_4,
    image: AphIDLogoLargeSVG,
    style: styles.useCaseImage,
    title: ["WE CONTROL AI, \nNOT THE OTHER WAY AROUND"],
    text: ["Aphid ID is your human identifier as\na Controller of bots."],
    type: "svg",
  },
  {
    backgroundImage: Images.onboarding_5,
    style: styles.idImage,
    title: ["OPERATORS"],
    text: [
      "An Operator is a human agent available to\n" +
      "assist you with customer support across the\n" +
      "internet. Submit a request and a certified\n" +
      "agent will be routed to assist you via chat.",
    ],
  },
  {
    backgroundImage: Images.onboarding_6,
    style: styles.idImage,
    title: ["Community"],
    text: [
      "Thank you for joining our community as we\n" +
      "embark on a journey to change the world\n" +
      "for the better.",
    ],
  },
];

const OnboardingScreen = () => {
  const navigation = useNavigation();

  const [activeIndex, setActiveIndex] = useState(0);
  const ref = useRef(null);

  const goNext = () => {
    ref.current?.snapToItem(activeIndex + 1);
  };

  const goEula = async () => {
    await storeDataStorage("onboarding", true);
    const acceptedEula = await getDataStorage("acceptedEula");
    const acceptedTerms = await getDataStorage("acceptedTerms");
    if (acceptedEula) {
      if (acceptedTerms) {
        navigation.navigate(routes.SIGNUP);
      } else {
        navigation.navigate(routes.TERMS);
      }
    } else {
      navigation.navigate(routes.EULA);
    }
  };
  const CustomText = ({ text }) => {
    return (
      <Text style={styles.carouselTxt}>
        {text.map((text, index) => {
          if (text.startsWith("@")) {
            return (
              <Text key={index} style={styles.carouselGreen}>
                {text.replace("@", "")}{" "}
              </Text>
            );
          }
          return (
            <Text key={index} style={styles.carouselTxt}>
              {text}
            </Text>
          );
        })}
      </Text>
    );
  };
  const renderItem = useCallback(
    ({ item, index }) => {
      return (
        <View style={{ ...styles.renderView }}>
          <StatusBar barStyle="light-content" />
          {item.image && (
            <View style={styles.carouselImage}>
              <View style={item.style}>
                {item.type === "svg" ? (
                  <item.image />
                ) : (
                  <Image source={item.image} style={item.style} />
                )}
              </View>
            </View>
          )}
          <Text style={styles.renderviewText}>{item.title}</Text>
          <CustomText text={item.text} />
        </View>
      );
    },
    [activeIndex],
  );

  useEffect(() => {
    (async function() {
      const onboarding = await getDataStorage("onboarding");
      if (onboarding) {
        navigation.navigate(routes.SIGNIN);
      }
    })();
  }, []);

  const getBackgroundImage = useMemo(() => {
    return carouselItems[activeIndex].backgroundImage;
  }, [activeIndex]);

  return (
    <ImageBackground
      source={getBackgroundImage}
      style={{
        width: "100%",
        height: "100%",
      }}>
      <View style={styles.container}>
        <View style={styles.content}>
          <View style={styles.carousel}>
            <Carousel
              layout={"default"}
              ref={ref}
              data={carouselItems}
              sliderWidth={90 * scale}
              itemWidth={ScreenWidth * 0.9}
              renderItem={renderItem}
              onSnapToItem={index => setActiveIndex(index)}
            />
          </View>
          <View style={styles.carouselImgContainer2}>
            <AphidLogoWhite />
            {/*<AphIDLogoLargeSVG />*/}
          </View>
          {activeIndex === 3 && (
            <View style={styles.warningTextContainer}>
              <Text style={styles.warningText}>
                Data is stored on IPFS. The InterPlanetary File System is an
                encrypted peer-to-peer network for storing and sharing data in a
                distributed file system.
              </Text>
            </View>
          )}
          <View style={styles.paginationContainer}>
            {activeIndex !== 5
              ? <>
              <TouchableOpacity
                style={[styles.skipContainerStyle]}
                onPress={() => goEula()}>
                <Text
                  style={activeIndex !== 5 ? styles.skipStyle : styles.skipSpace}>
                  {activeIndex !== 5 ? "Skip" : ""}
                </Text>
              </TouchableOpacity>
              <Pagination
                dotsLength={carouselItems.length}
                activeDotIndex={activeIndex}
                carouselRef={ref}
                dotStyle={styles.dotStyle}
                inactiveDotStyle={{
                  backgroundColor: "#999999",
                }}
                inactiveDotOpacity={0.9}
                inactiveDotScale={0.9}
              />
              {activeIndex !== 5 && <TouchableOpacity
                style={styles.skipContainerStyle}
                onPress={() => {
                  {
                    goNext();
                  }
                }}>
                <Text style={styles.skipStyle}>
                  {"Next"}
                </Text>
              </TouchableOpacity>}
            </>
              : <View style={{ paddingBottom: 20 * scale}}>
                <TouchableOpacity
                  style={styles.skipContainerStyle}
                  onPress={() => {goEula()}}>
                  <Text style={styles.skipStyle}>
                    {"Finish"}
                  </Text>
                </TouchableOpacity>
              </View>
            }
          </View>
        </View>
      </View>
    </ImageBackground>
  );
};
export default OnboardingScreen;
