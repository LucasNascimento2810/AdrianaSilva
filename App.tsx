import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  AppState,
  BackHandler,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { Nunito_500Medium } from '@expo-google-fonts/nunito/500Medium';
import { Nunito_700Bold } from '@expo-google-fonts/nunito/700Bold';
import { Nunito_800ExtraBold } from '@expo-google-fonts/nunito/800ExtraBold';
import { Nunito_900Black } from '@expo-google-fonts/nunito/900Black';
import {
  ArrowLeft,
  CalendarDays,
  Ellipsis,
  Heart,
  House,
  Shapes,
  type LucideIcon,
} from 'lucide-react-native';
import { dayKey } from './src/calendar';
import type { Activity } from './src/catalog';
import { byAge, initial, logEntry, type State } from './src/model';
import { Home, type Page, type Actions } from './src/Home';
import { Detail } from './src/Detail';
import { EditProfile, Library, More, Records, Schedule } from './src/Family';
import { Help, Toys } from './src/Help';
import { Admin } from './src/Admin';
import { Plan } from './src/Plan';
import { setReminder } from './src/notify';
import { Consult, Feedback, Partners, Pilot } from './src/Community';
import { c, s, T, Touch } from './src/ui';

const KEY = 'mooo-babys:demo:1';
const tabs: [Page, string, LucideIcon][] = [
  ['home', 'Início', House],
  ['library', 'Atividades', Shapes],
  ['schedule', 'Rotina', CalendarDays],
  ['saved', 'Favoritas', Heart],
  ['more', 'Mais', Ellipsis],
];
const fonts = {
  Medium: Nunito_500Medium,
  Bold: Nunito_700Bold,
  Extra: Nunito_800ExtraBold,
  Black: Nunito_900Black,
};
function Shell() {
  const [loaded, fontError] = useFonts(fonts);
  const [state, update] = useState<State>(initial),
    [ready, setReady] = useState(false),
    [error, setError] = useState(false);
  const [stack, route] = useState<Page[]>(['home']),
    [today, setToday] = useState(() => dayKey()),
    [day, setDay] = useState(today);
  const [detail, setDetail] = useState<{ a: Activity; date: string } | null>(null),
    [notice, notify] = useState('');
  const { width, height } = useWindowDimensions(),
    wide = width >= 660 && height > 660;
  const page = stack[stack.length - 1],
    top = stack[0];
  const writes = useRef(Promise.resolve());
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null),
    last = useRef(0);
  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        const data: State = raw ? JSON.parse(raw) : initial();
        if (
          !data.profile ||
          !Number.isInteger(data.profile.age) ||
          data.profile.age < 0 ||
          data.profile.age > 18 ||
          !data.schedules ||
          ![data.likes, data.history, data.drafts, data.published].every(Array.isArray)
        )
          throw Error();
        update(data);
      })
      .catch(() => setError(true))
      .finally(() => setReady(true));
    const refresh = () => setToday(dayKey());
    const subscription = AppState.addEventListener('change', refresh),
      timer = setInterval(refresh, 30000);
    return () => {
      subscription.remove();
      clearInterval(timer);
    };
  }, []);
  useEffect(() => {
    if (!ready || error) return;
    writes.current = writes.current
      .then(() => AsyncStorage.setItem(KEY, JSON.stringify(state)))
      .catch(() => setError(true));
  }, [ready, state, error]);
  useEffect(() => {
    if (notice) {
      const t = setTimeout(() => notify(''), 2400);
      return () => clearTimeout(t);
    }
  }, [notice]);
  function back() {
    if (detail) {
      setDetail(null);
      requestAnimationFrame(() => scroll.current?.scrollTo({ y: last.current, animated: false }));
      return true;
    }
    if (stack.length > 1) {
      route((old) => old.slice(0, -1));
      return true;
    }
    if (page !== 'home') {
      route(['home']);
      return true;
    }
    return false;
  }
  useEffect(() => {
    const handler = BackHandler.addEventListener('hardwareBackPress', back);
    return () => handler.remove();
  });
  if (!ready || (!loaded && !fontError))
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator color={c.green} />
      </View>
    );
  function go(p: Page) {
    if (p === 'schedule') setDay(today);
    if (tabs.some(([id]) => id === p)) {
      route([p]);
      scroll.current?.scrollTo({ y: 0, animated: false });
    } else route((old) => [...old, p]);
  }
  const actions: Actions = {
    state,
    go,
    today,
    like: (id) =>
      update((old) => ({
        ...old,
        likes: old.likes.includes(id) ? old.likes.filter((x) => x !== id) : [...old.likes, id],
      })),
    open: (a, date = today) => {
      if (byAge(state).some((x) => x.id === a.id)) setDetail({ a, date });
    },
  };
  function content() {
    if (detail) {
      const { a, date } = detail;
      const entry = state.history.find((h) => h.id === a.id && h.date === date);
      return (
        <Detail
          {...detail}
          today={today}
          entry={entry}
          liked={state.likes.includes(a.id)}
          like={() => actions.like(a.id)}
          save={(feeling, note) => {
            if (date > dayKey()) return;
            update((old) => logEntry(old, a, date, feeling, note));
            back();
            notify(entry ? 'Registro atualizado' : 'Atividade registrada!');
          }}
          remove={() => {
            update((old) => ({ ...old, history: old.history.filter((h) => h !== entry) }));
            back();
            notify('Registro excluído');
          }}
        />
      );
    }
    switch (page) {
      case 'home':
        return (
          <Home
            {...actions}
            showDay={(d) => {
              go('schedule');
              setDay(d);
            }}
          />
        );
      case 'library':
      case 'saved':
        return <Library {...actions} saved={page === 'saved'} />;
      case 'schedule':
        return <Schedule {...actions} day={day} setDay={setDay} />;
      case 'history':
        return <Records {...actions} />;
      case 'profile':
        return (
          <EditProfile
            profile={state.profile}
            save={(profile) => {
              update({
                ...state,
                profile,
                focus: profile.age === state.profile.age ? state.focus : undefined,
              });
              go('home');
              notify('Perfil atualizado');
            }}
            reset={async () => {
              if (state.reminder)
                try {
                  await setReminder();
                } catch {
                  notify('Cancele o lembrete antes de limpar');
                  return;
                }
              update({
                ...state,
                profile: initial().profile,
                likes: [],
                history: [],
                focus: undefined,
                feedback: [],
                reminder: undefined,
              });
              go('home');
              notify('Dados da família apagados');
            }}
          />
        );
      case 'plan':
        return <Plan state={state} update={update} notify={notify} today={today} />;
      case 'consult':
        return <Consult state={state} />;
      case 'partners':
        return <Partners state={state} />;
      case 'pilot':
        return <Pilot {...actions} />;
      case 'feedback':
        return <Feedback state={state} update={update} notify={notify} />;
      case 'more':
        return <More {...actions} />;
      case 'help':
        return <Help {...actions} />;
      case 'toys':
        return <Toys {...actions} />;
      case 'admin':
        return <Admin state={state} update={update} notify={notify} />;
    }
  }
  const sub = !!detail || stack.length > 1;
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: wide ? '#E1EDE6' : c.page,
      }}
    >
      <StatusBar style="dark" />
      <SafeAreaView
        style={{
          width: '100%',
          maxWidth: page === 'admin' ? 860 : wide ? 456 : 550,
          flex: 1,
          maxHeight: wide ? 920 : undefined,
          marginVertical: wide ? 16 : 0,
          overflow: 'hidden',
          borderRadius: wide ? 32 : 0,
          backgroundColor: c.page,
        }}
      >
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          {error && (
            <View style={{ backgroundColor: c.yellow, padding: 10 }}>
              <T size={13}>Armazenamento indisponível. As alterações valem apenas nesta sessão.</T>
            </View>
          )}
          {sub && (
            <View style={[s.between, { paddingHorizontal: 19, paddingTop: 5 }]}>
              <Touch label="Voltar" style={[s.row, { minHeight: 46 }]} onPress={back}>
                <ArrowLeft color={c.green} size={22} />
                <T weight="Extra" color={c.green}>
                  Voltar
                </T>
              </Touch>
              <T size={13} color={c.muted} weight="Bold">
                Mooo Babys · Teste
              </T>
            </View>
          )}
          <ScrollView
            key={detail ? 'detail' : page}
            ref={scroll}
            onScroll={(e) => {
              if (!detail) last.current = e.nativeEvent.contentOffset.y;
            }}
            scrollEventThrottle={100}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{
              paddingHorizontal: width < 360 ? 15 : 20,
              paddingTop: sub ? 10 : 20,
              paddingBottom: 34,
            }}
          >
            {content()}
          </ScrollView>
          {notice && (
            <View
              accessibilityLiveRegion="polite"
              pointerEvents="none"
              style={{
                position: 'absolute',
                alignSelf: 'center',
                bottom: sub ? 18 : 86,
                backgroundColor: c.ink,
                paddingVertical: 11,
                paddingHorizontal: 20,
                borderRadius: 24,
              }}
            >
              <T size={14} weight="Bold" color="white">
                {notice}
              </T>
            </View>
          )}
          {!sub && (
            <View
              style={{
                flexDirection: 'row',
                paddingVertical: 8,
                paddingHorizontal: 4,
                backgroundColor: 'white',
                borderTopWidth: 1,
                borderColor: c.line,
              }}
            >
              {tabs.map(([id, title, Icon]) => {
                const active = top === id,
                  tint = active ? c.green : c.muted;
                return (
                  <Touch
                    label={title}
                    selected={active}
                    key={id}
                    onPress={() => go(id)}
                    style={{
                      flex: 1,
                      alignItems: 'center',
                      justifyContent: 'center',
                      minHeight: 52,
                      gap: 1,
                    }}
                  >
                    <View
                      style={[
                        s.circle,
                        { height: 32, width: 49, backgroundColor: active ? c.pale : 'transparent' },
                      ]}
                    >
                      <Icon size={22} strokeWidth={active ? 2.5 : 1.8} color={tint} />
                    </View>
                    <T
                      weight={active ? 'Extra' : 'Bold'}
                      size={width < 360 ? 10 : 11.5}
                      color={tint}
                    >
                      {title}
                    </T>
                  </Touch>
                );
              })}
            </View>
          )}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}
export default function App() {
  return (
    <SafeAreaProvider>
      <Shell />
    </SafeAreaProvider>
  );
}
