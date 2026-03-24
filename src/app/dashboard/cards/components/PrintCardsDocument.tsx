"use client";
import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  Image,
  Svg,
  Defs,
  RadialGradient,
  Stop,
  Rect,
} from "@react-pdf/renderer";
import usePdfPreviewState from "@/src/hooks/usePdfPreviewState";
// import Card from './Card';
import defaultCard from "@/src/app/assests/mockCardData";
import CardInterface from "@/src/app/interfaces/CardInterface";

const defineFontSize = (textLength: number) => {
  if (textLength < 100) {
    return 8;
  } else if (textLength < 200) {
    return 7;
  } else {
    return 6;
  }
};

function calcCMDimensions(cmDimensions: number) {
  const toPixelsDimensions = cmDimensions * (72 / 2.54);
  return toPixelsDimensions;
}
// Create styles
const style = StyleSheet.create({
  page: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    flexWrap: "wrap",
    backgroundColor: "#E4E4E4",
  },
  section: {
    margin: 3,
    padding: 5,
    // flexGrow: 1,
  },
  cardContainer: {
    zIndex: 0,
    position: "relative",
    overflow: "hidden",
    borderWidth: 4,
    borderColor: "#7a5b3f",
    borderRadius: 4,
    height: "8.7cm",
    width: "6.3cm",
    backgroundColor: "#7a5b3f",
  },
  backgroundLayer: {
    position: "absolute",
    top: "0",
    bottom: "0",
    left: "0",
    right: "0",
    height: "8.4cm",
    width: "6cm",
  },
  header: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 2,
    paddingHorizontal: 2,
    fontSize: 11,
  },

  iconContainer: {
    gap: 8,
    paddingRight: 2,
    minHeight: "0.7cm",
  },
  icon: {
    width: 11,
    height: 11,
    zIndex: 20,
  },
  illustrationContainer: {
    width: "100%",
    height: "4.5cm",
    minHeight: "4.5cm",
    overflow: "hidden",
    position: "relative",
  },
  illustration: {
    objectFit: "fill",
  },
  iconFrame: {
    height: "0.7cm",
    borderRadius: 25,
  },
  detailsContainer: {
    display: "flex",
    position: "relative",
    justifyContent: "space-between",
    borderWidth: 1.5,
    borderColor: "#282f24",
    fontSize: 7,
    lineHeight: 1.3333333,
    marginHorizontal: 2,
    marginTop: 4,
    borderRadius: 4,
    paddingBottom: 3,
    paddingTop: 1,
    paddingHorizontal: 2,
  },
  costContainer: {
    position: "absolute",
    right: 4,
  },
  semiBoldTxt: {
    fontWeight: 600,
  },
  descriptionContainer: {
    paddingHorizontal: 4,
    paddingTop: 3,
    paddingBottom: 6,
  },
  additionalInfoContainer: {
    display: "flex",
    flexDirection: "row",
    gap: 40,
    justifyContent: "space-between",
    paddingHorizontal: 4,
    marginTop: 4,
    lineHeight: 1.428571,
  },
  copyRightsContainer: {
    position: "absolute",
    bottom: 2,
    width: "100%",
    textAlign: "center",
    marginTop: 2,
    fontSize: 5,
  },
});

export default function PrintCardsDocument({
  cardsToPrint,
}: {
  cardsToPrint: CardInterface[];
}) {
  return (
    <Document>
      <Page size="A4" style={style.page} wrap>
        {cardsToPrint.map((card, index) => {
          return (
            <View style={style.section} key={index} wrap={false}>
              <View style={style.cardContainer}>
                <View style={style.backgroundLayer}>
                  <Svg
                    height={calcCMDimensions(8.4).toString()}
                    width={calcCMDimensions(6).toString()}
                  >
                    <Defs>
                      <RadialGradient id="radialGradient">
                        <Stop
                          offset="0%"
                          stopColor="#ade07b"
                          stopOpacity={0.79}
                        />
                        <Stop
                          offset="27%"
                          stopColor="#8fd160"
                          stopOpacity={0.69}
                        />
                        <Stop
                          offset="52%"
                          stopColor="#92b360"
                          stopOpacity={0.83}
                        />
                        <Stop
                          offset="76%"
                          stopColor="#848b48"
                          stopOpacity={0.94}
                        />
                        <Stop offset="100%" stopColor="#7a6a3d" />
                      </RadialGradient>
                    </Defs>

                    <Rect
                      width="100%"
                      height="100%"
                      fill="url(#radialGradient)"
                    />
                  </Svg>
                </View>
                <View style={style.header}>
                  <View>
                    <Text>{card.title}</Text>
                  </View>
                  <View style={style.iconContainer}>
                    <View style={style.iconFrame}>
                      {card.iconSrc && (
                        <Image src={card.iconSrc} style={style.icon} />
                      )}
                    </View>
                  </View>
                </View>
                <View style={style.illustrationContainer}>
                  <Image
                    src={card.illustrationSrc}
                    style={style.illustration}
                  />
                </View>
                <View style={style.detailsContainer}>
                  <Text>
                    <Text style={style.semiBoldTxt}>Type : </Text>
                    <Text debug>{card.type}</Text>
                  </Text>
                  <View style={style.costContainer}>
                    <Text style={style.semiBoldTxt}>Cost : {card.cost}</Text>
                  </View>
                </View>
                <View style={style.descriptionContainer}>
                  {card.ability != null && card.ability !== "" && (
                    <Text style={{ fontSize: 8 }}>
                      <Text style={style.semiBoldTxt}>Special ability : </Text>
                      {card.ability}
                    </Text>
                  )}

                  <Text
                    style={{
                      fontSize: defineFontSize(card.description.length),
                      fontStyle: "italic",
                      paddingTop: 4,
                    }}
                  >
                    {card.description!}
                  </Text>
                </View>
                {card.additionalInfo && (
                  <View style={style.additionalInfoContainer}>
                    {card.additionalInfo.map((info) => (
                      <View key={info.id}>
                        <Text style={{ fontSize: 8 }}>
                          {info.category && (
                            <Text style={style.semiBoldTxt}>
                              {info.category} :{" "}
                            </Text>
                          )}
                          <Text>{info.value}</Text>
                        </Text>
                      </View>
                    ))}
                  </View>
                )}
                <View style={style.copyRightsContainer}>
                  <Text style={style.semiBoldTxt}>© Cards Forge</Text>
                </View>
              </View>
            </View>
          );
        })}
      </Page>
    </Document>
  );
}
