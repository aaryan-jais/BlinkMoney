import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  SafeAreaView,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const COLORS = {
  bg: "#080909",
  black: "#000000",
  white: "#F5F7F2",

  lime: "#C8F36B",
  lime2: "#B7E957",
  limeText: "#AFCF62",

  muted: "#858A85",
  muted2: "#5E635F",

  line: "#262A29",
  lineLight: "#303533",

  card: "#111313",
  card2: "#151817",
  soft: "#1B1E1D",

  input: "#0D0F0F",
};

const MOVES = [
  {
    number: "01",
    icon: "₹",
    category: "SAVE",
    title: "Build your emergency buffer",
    text: "Put aside ₹500 this week and make your safety net stronger.",
    action: "Save ₹500",
    reward: "+50 XP",
  },
  {
    number: "02",
    icon: "↗",
    category: "GROW",
    title: "Grow before you borrow",
    text: "You're ₹1,500 away from your next growth milestone.",
    action: "See my growth",
    reward: "+75 XP",
  },
  {
    number: "03",
    icon: "✦",
    category: "HABIT",
    title: "Make your next ₹21 count",
    text: "Small daily savings keep your Money Growth streak alive.",
    action: "Save ₹21",
    reward: "+25 XP",
  },
];

export default function HomeScreen() {
  const progress = useRef(new Animated.Value(0)).current;
  const moveScale = useRef(new Animated.Value(1)).current;
  const streakProgress = useRef(new Animated.Value(0)).current;

  const [moveIndex, setMoveIndex] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [xp, setXp] = useState(420);
  const [streak, setStreak] = useState(12);

  const move = MOVES[moveIndex];

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 0.85,
      duration: 1200,
      useNativeDriver: false,
    }).start();

    Animated.timing(streakProgress, {
      toValue: 0.8,
      duration: 1000,
      useNativeDriver: false,
    }).start();
  }, []);

  const animateMove = () => {
    Animated.sequence([
      Animated.timing(moveScale, {
        toValue: 0.97,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(moveScale, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const changeMove = (index: number) => {
    animateMove();
    setMoveIndex(index);
    setCompleted(false);
  };

  const nextMove = () => {
    animateMove();

    setMoveIndex((current) => {
      return (current + 1) % MOVES.length;
    });

    setCompleted(false);
  };

  const previousMove = () => {
    animateMove();

    setMoveIndex((current) => {
      return (current - 1 + MOVES.length) % MOVES.length;
    });

    setCompleted(false);
  };

  const openNextMove = () => {
    router.push({
      pathname: "/next-move",
      params: {
        move: String(moveIndex),
      },
    });
  };

  const handleMoveAction = () => {
    if (moveIndex === 1) {
      router.push("/growth");
      return;
    }

    if (!completed) {
      setCompleted(true);

      setXp((value) => value + (moveIndex === 0 ? 50 : 25));

      setStreak((value) => value + 1);
    }
  };

  const shareProgress = async () => {
    try {
      await Share.share({
        message:
          "I'm on a 12-day Money Growth streak with BlinkMoney. 🔥\n\n" +
          "Save → Grow → Borrow → Still grow.\n\n" +
          "Small moves. Bigger wealth.\n\n" +
          "Start your own journey.",
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {/* =====================================================
            HEADER
        ===================================================== */}

        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>
              blinkmoney
              <Text style={styles.logoDot}>.</Text>
            </Text>

            <Text style={styles.welcome}>
              Good morning, Aaryan
            </Text>
          </View>

          <TouchableOpacity
            style={styles.profile}
            activeOpacity={0.8}
          >
            <Text style={styles.profileText}>A</Text>
          </TouchableOpacity>
        </View>

        {/* =====================================================
            HERO
        ===================================================== */}

        <View style={styles.hero}>
          <View style={styles.heroTop}>
            <View style={styles.heroTextContainer}>
              <Text style={styles.eyebrow}>
                YOUR LIQUID WEALTH
              </Text>

              <Text style={styles.heroHeading}>
                Your money
              </Text>

              <Text style={styles.heroHeadingAccent}>
                is still growing.
              </Text>
            </View>

            <View style={styles.targetCircle}>
              <Text style={styles.targetNumber}>
                +15%
              </Text>

              <Text style={styles.targetLabel}>
                TARGET
              </Text>
            </View>
          </View>

          <View style={styles.moneyBlock}>
            <Text style={styles.balance}>
              ₹8,500
            </Text>

            <Text style={styles.balanceCaption}>
              total portfolio value
            </Text>
          </View>

          <View style={styles.progressLabels}>
            <Text style={styles.progressCurrent}>
              ₹8.5K
            </Text>

            <Text style={styles.progressTarget}>
              ₹10K milestone
            </Text>
          </View>

          <View style={styles.progressTrack}>
            <Animated.View
              style={[
                styles.progressFill,
                {
                  width: progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: ["0%", "100%"],
                  }),
                },
              ]}
            />
          </View>

          <Text style={styles.progressCaption}>
            ₹1,500 more to unlock your next level
          </Text>

          <TouchableOpacity
            style={styles.primaryButton}
            activeOpacity={0.8}
            onPress={() => router.push("/growth")}
          >
            <Text style={styles.primaryButtonText}>
              See my growth
            </Text>

            <Text style={styles.primaryButtonArrow}>
              ↗
            </Text>
          </TouchableOpacity>
        </View>

        {/* =====================================================
            MONEY LOOP STATEMENT
        ===================================================== */}

        <View style={styles.loopStatement}>
          <Text style={styles.loopBigText}>
            SAVE
          </Text>

          <Text style={styles.loopArrow}>
            →
          </Text>

          <Text style={styles.loopBigText}>
            GROW
          </Text>

          <Text style={styles.loopArrow}>
            →
          </Text>

          <Text style={styles.loopBigText}>
            BORROW
          </Text>
        </View>

        <Text style={styles.loopBottom}>
          Still grow.
        </Text>

        {/* =====================================================
            XP
        ===================================================== */}

        <View style={styles.xpCard}>
          <View style={styles.xpTop}>
            <View>
              <Text style={styles.xpEyebrow}>
                MONEY GROWTH XP
              </Text>

              <Text style={styles.xpValue}>
                {xp} XP
              </Text>
            </View>

            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>
                LEVEL 04
              </Text>
            </View>
          </View>

          <View style={styles.xpTrack}>
            <View
              style={[
                styles.xpFill,
                {
                  width: `${Math.min(
                    (xp % 500) / 5,
                    100
                  )}%`,
                },
              ]}
            />
          </View>

          <View style={styles.xpBottom}>
            <Text style={styles.xpMuted}>
              {500 - (xp % 500)} XP to Level 05
            </Text>

            <Text style={styles.xpMuted}>
              Keep moving
            </Text>
          </View>
        </View>

        {/* =====================================================
            NEXT MONEY MOVE
        ===================================================== */}

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionEyebrow}>
              YOUR NEXT MONEY MOVE
            </Text>

            <Text style={styles.sectionHeading}>
              One small move.
            </Text>
          </View>

          <Text style={styles.counter}>
            {moveIndex + 1}/3
          </Text>
        </View>

        <Animated.View
          style={[
            styles.moveCard,
            {
              transform: [
                {
                  scale: moveScale,
                },
              ],
            },
          ]}
        >
          <View style={styles.moveHeader}>
            <View style={styles.moveNumber}>
              <Text style={styles.moveNumberText}>
                {move.number}
              </Text>
            </View>

            <View style={styles.moveCategory}>
              <Text style={styles.moveCategoryText}>
                {move.category}
              </Text>
            </View>
          </View>

          <View style={styles.moveTitleRow}>
            <Text style={styles.moveTitle}>
              {move.title}
            </Text>

            <View style={styles.rewardBadge}>
              <Text style={styles.rewardText}>
                {move.reward}
              </Text>
            </View>
          </View>

          <Text style={styles.moveDescription}>
            {move.text}
          </Text>

          <TouchableOpacity
            style={[
              styles.moveButton,
              completed && styles.moveButtonCompleted,
            ]}
            activeOpacity={0.8}
            onPress={handleMoveAction}
          >
            <Text
              style={[
                styles.moveButtonText,
                completed &&
                  styles.moveButtonCompletedText,
              ]}
            >
              {completed
                ? "Move completed ✓"
                : move.action}
            </Text>

            {!completed && (
              <Text style={styles.moveButtonArrow}>
                →
              </Text>
            )}
          </TouchableOpacity>

          <View style={styles.moveNavigation}>
            <TouchableOpacity
              style={styles.navCircle}
              onPress={previousMove}
              activeOpacity={0.8}
            >
              <Text style={styles.navText}>
                ←
              </Text>
            </TouchableOpacity>

            <View style={styles.pagination}>
              {MOVES.map((_, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => changeMove(index)}
                  activeOpacity={0.8}
                  style={[
                    styles.paginationDot,
                    index === moveIndex &&
                      styles.paginationDotActive,
                  ]}
                />
              ))}
            </View>

            <TouchableOpacity
              style={styles.navCircle}
              onPress={nextMove}
              activeOpacity={0.8}
            >
              <Text style={styles.navText}>
                →
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.detailLink}
            onPress={openNextMove}
            activeOpacity={0.7}
          >
            <Text style={styles.detailLinkText}>
              View this money move
            </Text>

            <Text style={styles.detailArrow}>
              ↗
            </Text>
          </TouchableOpacity>
        </Animated.View>

        {/* =====================================================
            MOMENTUM
        ===================================================== */}

        <View style={styles.sectionHeaderSimple}>
          <Text style={styles.sectionEyebrow}>
            YOUR MOMENTUM
          </Text>

          <Text style={styles.sectionHeading}>
            Keep the streak alive.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.streakCard}
          activeOpacity={0.85}
          onPress={() => router.push("/growth")}
        >
          <View style={styles.streakLeft}>
            <View style={styles.fireCircle}>
              <Text style={styles.fire}>
                🔥
              </Text>
            </View>

            <View style={styles.streakTextContainer}>
              <Text style={styles.streakEyebrow}>
                MONEY GROWTH STREAK
              </Text>

              <Text style={styles.streakTitle}>
                {streak} days
              </Text>

              <Text style={styles.streakDescription}>
                You're building a habit that compounds.
              </Text>
            </View>
          </View>

          <Text style={styles.streakArrow}>
            ↗
          </Text>
        </TouchableOpacity>

        {/* =====================================================
            WEEKLY CHALLENGE
        ===================================================== */}

        <View style={styles.challengeCard}>
          <View style={styles.challengeTop}>
            <View>
              <Text style={styles.challengeEyebrow}>
                THIS WEEK
              </Text>

              <Text style={styles.challengeTitle}>
                3 money moves
              </Text>
            </View>

            <View style={styles.challengeCircle}>
              <Text style={styles.challengeNumber}>
                2
              </Text>

              <Text style={styles.challengeOf}>
                /3
              </Text>
            </View>
          </View>

          <View style={styles.challengeTrack}>
            <View style={styles.challengeFill} />
          </View>

          <Text style={styles.challengeDescription}>
            Complete one more move to unlock your
            next streak badge.
          </Text>
        </View>

        {/* =====================================================
            MONEY LOOP
        ===================================================== */}

        <View style={styles.sectionHeaderSimple}>
          <Text style={styles.sectionEyebrow}>
            THE MONEY LOOP
          </Text>

          <Text style={styles.sectionHeading}>
            Your money keeps working.
          </Text>
        </View>

        <View style={styles.loopCard}>
          <LoopRow
            number="01"
            title="Save"
            description="Start small from ₹21/day"
            active
          />

          <View style={styles.loopDivider} />

          <LoopRow
            number="02"
            title="Grow"
            description="Keep your money working"
            active
          />

          <View style={styles.loopDivider} />

          <LoopRow
            number="03"
            title="Borrow"
            description="Access cash without selling"
          />

          <View style={styles.loopDivider} />

          <LoopRow
            number="04"
            title="Still grow"
            description="Your money stays invested"
          />
        </View>

        {/* =====================================================
            DIVERSIFICATION
        ===================================================== */}

        <View style={styles.sectionHeaderSimple}>
          <Text style={styles.sectionEyebrow}>
            YOUR MONEY, DIVERSIFIED
          </Text>

          <Text style={styles.sectionHeading}>
            Built across assets.
          </Text>
        </View>

        <View style={styles.assetCard}>
          <AssetBar
            name="Stocks"
            percentage="65.14%"
            value={65.14}
            icon="↗"
          />

          <AssetBar
            name="FD"
            percentage="14.50%"
            value={14.5}
            icon="◫"
          />

          <AssetBar
            name="Gold"
            percentage="8.75%"
            value={8.75}
            icon="◈"
          />

          <AssetBar
            name="Others"
            percentage="11.61%"
            value={11.61}
            icon="✦"
          />
        </View>

        <TouchableOpacity
          style={styles.viewAllButton}
          activeOpacity={0.8}
          onPress={() => router.push("/growth")}
        >
          <Text style={styles.viewAllText}>
            View all assets
          </Text>

          <Text style={styles.viewAllArrow}>
            →
          </Text>
        </TouchableOpacity>

        {/* =====================================================
            BIG STATEMENT
        ===================================================== */}

        <View style={styles.statementCard}>
          <Text style={styles.statementSmall}>
            WHEN LIFE HAPPENS,
          </Text>

          <Text style={styles.statementText}>
            Your money doesn't
          </Text>

          <Text style={styles.statementAccent}>
            have to stop growing.
          </Text>

          <TouchableOpacity
            style={styles.statementButton}
            onPress={() => router.push("/growth")}
            activeOpacity={0.8}
          >
            <Text style={styles.statementButtonText}>
              Explore growth
            </Text>

            <Text style={styles.statementButtonArrow}>
              ↗
            </Text>
          </TouchableOpacity>
        </View>

        {/* =====================================================
            ACHIEVEMENT
        ===================================================== */}

        <View style={styles.sectionHeaderSimple}>
          <Text style={styles.sectionEyebrow}>
            LATEST WIN
          </Text>
        </View>

        <TouchableOpacity
          style={styles.achievementCard}
          activeOpacity={0.8}
          onPress={() => router.push("/achievement")}
        >
          <View style={styles.achievementIcon}>
            <Text style={styles.achievementIconText}>
              ✦
            </Text>
          </View>

          <View style={styles.achievementContent}>
            <Text style={styles.achievementTitle}>
              Smart Saver
            </Text>

            <Text style={styles.achievementDescription}>
              ₹5,000 milestone unlocked
            </Text>
          </View>

          <Text style={styles.achievementArrow}>
            ↗
          </Text>
        </TouchableOpacity>

        {/* =====================================================
            SHARE
        ===================================================== */}

        <TouchableOpacity
          style={styles.shareCard}
          activeOpacity={0.85}
          onPress={shareProgress}
        >
          <View style={styles.shareContent}>
            <Text style={styles.shareEyebrow}>
              SHARE THE JOURNEY
            </Text>

            <Text style={styles.shareTitle}>
              Turn your streak into someone's
              starting point.
            </Text>

            <Text style={styles.shareDescription}>
              Share your progress and invite a friend
              to start their own money journey.
            </Text>
          </View>

          <View style={styles.shareButton}>
            <Text style={styles.shareButtonText}>
              ↗
            </Text>
          </View>
        </TouchableOpacity>

        {/* =====================================================
            FOOTER
        ===================================================== */}

        <View style={styles.footer}>
          <Text style={styles.footerBrand}>
            blinkmoney.
          </Text>

          <Text style={styles.footerText}>
            Save. Grow. Borrow. Still grow.
          </Text>

          <Text style={styles.footerTiny}>
            Your wealth journey, made visible.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ============================================================
   LOOP ROW
============================================================ */

function LoopRow({
  number,
  title,
  description,
  active = false,
}: {
  number: string;
  title: string;
  description: string;
  active?: boolean;
}) {
  return (
    <View style={styles.loopRow}>
      <View
        style={[
          styles.loopNumber,
          active && styles.loopNumberActive,
        ]}
      >
        <Text
          style={[
            styles.loopNumberText,
            active && styles.loopNumberTextActive,
          ]}
        >
          {number}
        </Text>
      </View>

      <View style={styles.loopRowContent}>
        <Text style={styles.loopRowTitle}>
          {title}
        </Text>

        <Text style={styles.loopRowDescription}>
          {description}
        </Text>
      </View>

      <Text style={styles.loopRowArrow}>
        →
      </Text>
    </View>
  );
}

/* ============================================================
   ASSET BAR
============================================================ */

function AssetBar({
  name,
  percentage,
  value,
  icon,
}: {
  name: string;
  percentage: string;
  value: number;
  icon: string;
}) {
  return (
    <View style={styles.assetRow}>
      <View style={styles.assetTop}>
        <View style={styles.assetNameContainer}>
          <View style={styles.assetIcon}>
            <Text style={styles.assetIconText}>
              {icon}
            </Text>
          </View>

          <Text style={styles.assetName}>
            {name}
          </Text>
        </View>

        <Text style={styles.assetPercentage}>
          {percentage}
        </Text>
      </View>

      <View style={styles.assetTrack}>
        <View
          style={[
            styles.assetFill,
            {
              width: `${value}%`,
            },
          ]}
        />
      </View>
    </View>
  );
}

/* ============================================================
   STYLES
============================================================ */

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },

  container: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 60,
  },

  /* ========================================================
     HEADER
  ======================================================== */

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 28,
  },

  logo: {
    color: COLORS.white,
    fontSize: 25,
    fontWeight: "900",
    letterSpacing: -1.5,
  },

  logoDot: {
    color: COLORS.lime,
  },

  welcome: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 5,
  },

  profile: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#151817",
    borderWidth: 1,
    borderColor: "#343936",
    alignItems: "center",
    justifyContent: "center",
  },

  profileText: {
    color: COLORS.lime,
    fontSize: 15,
    fontWeight: "900",
  },

  /* ========================================================
     HERO
  ======================================================== */

  hero: {
    backgroundColor: "#101212",
    borderRadius: 28,
    padding: 23,
    borderWidth: 1,
    borderColor: "#292E2C",
  },

  heroTop: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  heroTextContainer: {
    flex: 1,
    paddingRight: 10,
  },

  eyebrow: {
    color: COLORS.muted,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.6,
  },

  heroHeading: {
    color: COLORS.white,
    fontSize: 31,
    lineHeight: 33,
    fontWeight: "900",
    letterSpacing: -1.4,
    marginTop: 12,
  },

  heroHeadingAccent: {
    color: COLORS.lime,
    fontSize: 31,
    lineHeight: 33,
    fontWeight: "900",
    letterSpacing: -1.4,
  },

  targetCircle: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: "#19200F",
    borderWidth: 1,
    borderColor: "#4A5C29",
    alignItems: "center",
    justifyContent: "center",
  },

  targetNumber: {
    color: COLORS.lime,
    fontSize: 14,
    fontWeight: "900",
  },

  targetLabel: {
    color: COLORS.muted,
    fontSize: 7,
    fontWeight: "800",
    marginTop: 2,
  },

  moneyBlock: {
    marginTop: 30,
  },

  balance: {
    color: COLORS.white,
    fontSize: 44,
    lineHeight: 48,
    fontWeight: "900",
    letterSpacing: -2,
  },

  balanceCaption: {
    color: COLORS.muted2,
    fontSize: 10,
    marginTop: 2,
  },

  progressLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 27,
    marginBottom: 8,
  },

  progressCurrent: {
    color: COLORS.lime,
    fontSize: 10,
    fontWeight: "800",
  },

  progressTarget: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: "700",
  },

  progressTrack: {
    height: 6,
    borderRadius: 10,
    backgroundColor: "#292D2C",
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    borderRadius: 10,
    backgroundColor: COLORS.lime,
  },

  progressCaption: {
    color: COLORS.muted2,
    fontSize: 10,
    marginTop: 9,
  },

  primaryButton: {
    height: 52,
    borderRadius: 15,
    backgroundColor: COLORS.lime,
    marginTop: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  primaryButtonText: {
    color: COLORS.black,
    fontSize: 13,
    fontWeight: "900",
  },

  primaryButtonArrow: {
    color: COLORS.black,
    fontSize: 18,
    fontWeight: "900",
    marginLeft: 8,
  },

  /* ========================================================
     LOOP STATEMENT
  ======================================================== */

  loopStatement: {
    marginTop: 31,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
  },

  loopBigText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: "900",
    letterSpacing: 1,
  },

  loopArrow: {
    color: COLORS.lime,
    fontSize: 17,
    fontWeight: "900",
    marginHorizontal: 8,
  },

  loopBottom: {
    textAlign: "center",
    color: COLORS.muted,
    fontSize: 20,
    fontWeight: "900",
    letterSpacing: -0.5,
    marginTop: 3,
  },

  /* ========================================================
     XP
  ======================================================== */

  xpCard: {
    marginTop: 30,
    backgroundColor: COLORS.card,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 17,
  },

  xpTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  xpEyebrow: {
    color: COLORS.lime,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.4,
  },

  xpValue: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: "900",
    marginTop: 3,
  },

  levelBadge: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 10,
    backgroundColor: "#18200F",
    borderWidth: 1,
    borderColor: "#313C20",
  },

  levelText: {
    color: COLORS.lime,
    fontSize: 8,
    fontWeight: "900",
  },

  xpTrack: {
    height: 5,
    backgroundColor: "#252928",
    borderRadius: 10,
    marginTop: 15,
    overflow: "hidden",
  },

  xpFill: {
    height: "100%",
    backgroundColor: COLORS.lime,
    borderRadius: 10,
  },

  xpBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },

  xpMuted: {
    color: COLORS.muted2,
    fontSize: 9,
  },

  /* ========================================================
     SECTION
  ======================================================== */

  sectionHeader: {
    marginTop: 40,
    marginBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },

  sectionHeaderSimple: {
    marginTop: 38,
    marginBottom: 15,
  },

  sectionEyebrow: {
    color: COLORS.lime,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.5,
  },

  sectionHeading: {
    color: COLORS.white,
    fontSize: 23,
    fontWeight: "900",
    letterSpacing: -0.8,
    marginTop: 5,
  },

  counter: {
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: "800",
  },

  /* ========================================================
     MONEY MOVE
  ======================================================== */

  moveCard: {
    backgroundColor: "#151817",
    borderRadius: 27,
    padding: 19,
    borderWidth: 1,
    borderColor: "#2A2E2D",
  },

  moveHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  moveNumber: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#0B0D0D",
    borderWidth: 1,
    borderColor: "#303533",
    alignItems: "center",
    justifyContent: "center",
  },

  moveNumberText: {
    color: COLORS.lime,
    fontSize: 11,
    fontWeight: "900",
  },

  moveCategory: {
    paddingHorizontal: 12,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#1B2114",
    borderWidth: 1,
    borderColor: "#303B20",
    alignItems: "center",
    justifyContent: "center",
  },

  moveCategoryText: {
    color: COLORS.lime,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1,
  },

  moveTitleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 23,
  },

  moveTitle: {
    flex: 1,
    color: COLORS.white,
    fontSize: 25,
    lineHeight: 28,
    fontWeight: "900",
    letterSpacing: -0.9,
  },

  rewardBadge: {
    backgroundColor: "#1A2114",
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 6,
    marginLeft: 8,
    marginTop: 2,
    borderWidth: 1,
    borderColor: "#303C20",
  },

  rewardText: {
    color: COLORS.lime,
    fontSize: 8,
    fontWeight: "900",
  },

  moveDescription: {
    color: "#909690",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 9,
    maxWidth: 290,
  },

  moveButton: {
    height: 49,
    borderRadius: 14,
    backgroundColor: COLORS.lime,
    marginTop: 19,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  moveButtonCompleted: {
    backgroundColor: "#19200F",
    borderWidth: 1,
    borderColor: "#3B4A24",
  },

  moveButtonText: {
    color: COLORS.black,
    fontSize: 12,
    fontWeight: "900",
  },

  moveButtonCompletedText: {
    color: COLORS.lime,
  },

  moveButtonArrow: {
    color: COLORS.black,
    fontSize: 17,
    fontWeight: "900",
    marginLeft: 8,
  },

  moveNavigation: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 15,
  },

  navCircle: {
    width: 31,
    height: 31,
    borderRadius: 16,
    backgroundColor: "#202423",
    borderWidth: 1,
    borderColor: "#303533",
    alignItems: "center",
    justifyContent: "center",
  },

  navText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "900",
  },

  pagination: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  paginationDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#4A504C",
  },

  paginationDotActive: {
    width: 20,
    backgroundColor: COLORS.lime,
  },

  detailLink: {
    marginTop: 13,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
  },

  detailLinkText: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: "800",
  },

  detailArrow: {
    color: COLORS.lime,
    fontSize: 13,
    marginLeft: 5,
  },

  /* ========================================================
     STREAK
  ======================================================== */

  streakCard: {
    backgroundColor: COLORS.card,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
  },

  streakLeft: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },

  fireCircle: {
    width: 49,
    height: 49,
    borderRadius: 17,
    backgroundColor: "#1A2114",
    borderWidth: 1,
    borderColor: "#354321",
    alignItems: "center",
    justifyContent: "center",
  },

  fire: {
    fontSize: 20,
  },

  streakTextContainer: {
    flex: 1,
    marginLeft: 12,
  },

  streakEyebrow: {
    color: COLORS.lime,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.2,
  },

  streakTitle: {
    color: COLORS.white,
    fontSize: 19,
    fontWeight: "900",
    marginTop: 2,
  },

  streakDescription: {
    color: COLORS.muted,
    fontSize: 9,
    marginTop: 2,
  },

  streakArrow: {
    color: COLORS.lime,
    fontSize: 20,
    fontWeight: "900",
  },

  /* ========================================================
     CHALLENGE
  ======================================================== */

  challengeCard: {
    marginTop: 14,
    backgroundColor: "#151817",
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: "#303533",
  },

  challengeTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  challengeEyebrow: {
    color: COLORS.lime,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.4,
  },

  challengeTitle: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: "900",
    marginTop: 4,
  },

  challengeCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#1A2114",
    borderWidth: 1,
    borderColor: "#354321",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },

  challengeNumber: {
    color: COLORS.lime,
    fontSize: 20,
    fontWeight: "900",
  },

  challengeOf: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: "800",
    marginTop: 8,
  },

  challengeTrack: {
    height: 6,
    backgroundColor: "#292D2C",
    borderRadius: 10,
    marginTop: 18,
    overflow: "hidden",
  },

  challengeFill: {
    width: "66%",
    height: "100%",
    backgroundColor: COLORS.lime,
    borderRadius: 10,
  },

  challengeDescription: {
    color: COLORS.muted,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 9,
  },

  /* ========================================================
     LOOP CARD
  ======================================================== */

  loopCard: {
    backgroundColor: "#101212",
    borderRadius: 25,
    padding: 17,
    borderWidth: 1,
    borderColor: COLORS.line,
  },

  loopRow: {
    minHeight: 58,
    flexDirection: "row",
    alignItems: "center",
  },

  loopNumber: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#1B1E1D",
    borderWidth: 1,
    borderColor: "#292D2C",
    alignItems: "center",
    justifyContent: "center",
  },

  loopNumberActive: {
    backgroundColor: "#1A2114",
    borderColor: "#354321",
  },

  loopNumberText: {
    color: COLORS.muted,
    fontSize: 9,
    fontWeight: "900",
  },

  loopNumberTextActive: {
    color: COLORS.lime,
  },

  loopRowContent: {
    flex: 1,
    marginLeft: 13,
  },

  loopRowTitle: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "900",
  },

  loopRowDescription: {
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 3,
  },

  loopRowArrow: {
    color: COLORS.muted,
    fontSize: 16,
    fontWeight: "900",
  },

  loopDivider: {
    height: 1,
    backgroundColor: COLORS.line,
    marginLeft: 18,
  },

  /* ========================================================
     ASSETS
  ======================================================== */

  assetCard: {
    backgroundColor: COLORS.card,
    borderRadius: 25,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.line,
  },

  assetRow: {
    marginBottom: 20,
  },

  assetTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  assetNameContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  assetIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: "#1A2114",
    borderWidth: 1,
    borderColor: "#354321",
    alignItems: "center",
    justifyContent: "center",
  },

  assetIconText: {
    color: COLORS.lime,
    fontSize: 15,
    fontWeight: "900",
  },

  assetName: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: "800",
    marginLeft: 10,
  },

  assetPercentage: {
    color: COLORS.lime,
    fontSize: 13,
    fontWeight: "900",
  },

  assetTrack: {
    height: 5,
    borderRadius: 10,
    backgroundColor: "#292D2C",
    marginTop: 9,
    overflow: "hidden",
  },

  assetFill: {
    height: "100%",
    backgroundColor: COLORS.lime,
    borderRadius: 10,
  },

  viewAllButton: {
    height: 45,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.line,
    marginTop: 10,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    backgroundColor: "#0D0F0F",
  },

  viewAllText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: "800",
  },

  viewAllArrow: {
    color: COLORS.lime,
    fontSize: 16,
    marginLeft: 7,
  },

  /* ========================================================
     STATEMENT
  ======================================================== */

  statementCard: {
    backgroundColor: "#111313",
    borderRadius: 28,
    padding: 23,
    marginTop: 38,
    borderWidth: 1,
    borderColor: "#2A2E2D",
  },

  statementSmall: {
    color: COLORS.lime,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.5,
  },

  statementText: {
    color: COLORS.white,
    fontSize: 28,
    lineHeight: 31,
    fontWeight: "900",
    letterSpacing: -1,
    marginTop: 17,
  },

  statementAccent: {
    color: COLORS.lime,
    fontSize: 28,
    lineHeight: 31,
    fontWeight: "900",
    letterSpacing: -1,
  },

  statementButton: {
    height: 47,
    borderRadius: 14,
    backgroundColor: COLORS.lime,
    marginTop: 21,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  statementButtonText: {
    color: COLORS.black,
    fontSize: 12,
    fontWeight: "900",
  },

  statementButtonArrow: {
    color: COLORS.black,
    fontSize: 16,
    marginLeft: 8,
  },

  /* ========================================================
     ACHIEVEMENT
  ======================================================== */

  achievementCard: {
    backgroundColor: COLORS.card,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
  },

  achievementIcon: {
    width: 51,
    height: 51,
    borderRadius: 16,
    backgroundColor: "#1A2114",
    borderWidth: 1,
    borderColor: "#354321",
    alignItems: "center",
    justifyContent: "center",
  },

  achievementIconText: {
    color: COLORS.lime,
    fontSize: 24,
    fontWeight: "900",
  },

  achievementContent: {
    flex: 1,
    marginLeft: 13,
  },

  achievementTitle: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "900",
  },

  achievementDescription: {
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 4,
  },

  achievementArrow: {
    color: COLORS.lime,
    fontSize: 19,
    fontWeight: "900",
  },

  /* ========================================================
     SHARE
  ======================================================== */

  shareCard: {
    backgroundColor: "#0D0F0F",
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#292D2C",
    padding: 18,
    marginTop: 14,
    flexDirection: "row",
    alignItems: "center",
  },

  shareContent: {
    flex: 1,
    paddingRight: 10,
  },

  shareEyebrow: {
    color: COLORS.lime,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.4,
  },

  shareTitle: {
    color: COLORS.white,
    fontSize: 15,
    lineHeight: 19,
    fontWeight: "900",
    marginTop: 5,
  },

  shareDescription: {
    color: COLORS.muted,
    fontSize: 9,
    lineHeight: 14,
    marginTop: 7,
  },

  shareButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.lime,
    alignItems: "center",
    justifyContent: "center",
  },

  shareButtonText: {
    color: COLORS.black,
    fontSize: 19,
    fontWeight: "900",
  },

  /* ========================================================
     FOOTER
  ======================================================== */

  footer: {
    alignItems: "center",
    marginTop: 42,
  },

  footerBrand: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: "900",
  },

  footerText: {
    color: COLORS.muted2,
    fontSize: 9,
    marginTop: 5,
  },

  footerTiny: {
    color: "#41413D",
    fontSize: 8,
    marginTop: 10,
  },
});