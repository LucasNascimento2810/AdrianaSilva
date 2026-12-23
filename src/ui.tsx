import type { ReactNode } from 'react';
import {
  Image,
  Pressable,
  Text,
  TextInput,
  View,
  StyleSheet,
  type TextProps,
  type TextInputProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { Check, ChevronRight, Clock3, Heart } from 'lucide-react-native';
import type { Activity } from './catalog';

export const c = {
  page: '#FFFCF6',
  ink: '#203F36',
  muted: '#597068',
  green: '#1D705B',
  pale: '#E6F2E9',
  line: '#E8E8DD',
  peach: '#FCE3D4',
  coral: '#D5634F',
  gold: '#F4B856',
  yellow: '#FFF0CD',
  lavender: '#EDE8F8',
  blue: '#DEF0F4',
};
export const backgrounds = [
  c.peach,
  c.yellow,
  c.blue,
  c.yellow,
  c.lavender,
  c.pale,
  c.peach,
  c.yellow,
  c.lavender,
  c.pale,
];
export const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  group: { gap: 12 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: c.line,
    padding: 18,
    gap: 12,
  },
  circle: {
    width: 44,
    height: 44,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  field: {
    fontFamily: 'Medium',
    fontSize: 16,
    color: c.ink,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#D5DFD7',
    borderRadius: 15,
    backgroundColor: 'white',
    minHeight: 50,
  },
  chips: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', alignItems: 'center' },
});
export function T({
  size = 16,
  color = c.ink,
  weight = 'Medium',
  style,
  ...p
}: TextProps & { size?: number; color?: string; weight?: 'Medium' | 'Bold' | 'Extra' | 'Black' }) {
  return (
    <Text
      {...p}
      style={[
        {
          fontFamily: weight,
          color,
          fontSize: size,
          lineHeight: Math.ceil(size * (size > 19 ? 1.17 : 1.38)),
          letterSpacing: size > 19 ? -0.65 : 0,
        },
        style,
      ]}
    />
  );
}
export function Title({ children, size = 24 }: { children: ReactNode; size?: number }) {
  return (
    <T accessibilityRole="header" size={size} weight="Extra">
      {children}
    </T>
  );
}
export function Note({ children }: { children: ReactNode }) {
  return (
    <T color={c.muted} size={14}>
      {children}
    </T>
  );
}
export function Touch({
  children,
  onPress,
  label,
  style,
  selected,
  disabled = false,
}: {
  children: ReactNode;
  onPress: () => void;
  label?: string;
  style?: StyleProp<ViewStyle>;
  selected?: boolean;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled, selected }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        style,
        disabled && { opacity: 0.43 },
        pressed && { opacity: 0.77, transform: [{ scale: 0.984 }] },
      ]}
    >
      {children}
    </Pressable>
  );
}
export function Button({
  title,
  onPress,
  icon: Icon,
  sub = false,
  disabled = false,
}: {
  title: string;
  onPress: () => void;
  icon?: LucideIcon;
  sub?: boolean;
  disabled?: boolean;
}) {
  const color = sub ? c.green : 'white';
  return (
    <Touch
      label={title}
      disabled={disabled}
      onPress={onPress}
      style={[
        s.row,
        {
          alignSelf: 'stretch',
          minHeight: 49,
          justifyContent: 'center',
          backgroundColor: sub ? c.pale : c.green,
          borderRadius: 17,
          paddingHorizontal: 14,
          paddingVertical: 9,
        },
      ]}
    >
      {Icon && <Icon size={19} color={color} />}
      <T weight="Extra" size={16} color={color} style={{ flexShrink: 1, textAlign: 'center' }}>
        {title}
      </T>
    </Touch>
  );
}
export function Chip({
  title,
  active,
  onPress,
}: {
  title: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Touch
      selected={active}
      onPress={onPress}
      style={{
        minHeight: 42,
        paddingVertical: 9,
        paddingHorizontal: 14,
        justifyContent: 'center',
        borderRadius: 23,
        borderWidth: 1,
        borderColor: active ? c.green : c.line,
        backgroundColor: active ? c.green : '#fff',
      }}
    >
      <T weight="Bold" size={14} color={active ? 'white' : c.ink}>
        {title}
      </T>
    </Touch>
  );
}
export function Field({ label, style, ...rest }: TextInputProps & { label: string }) {
  return (
    <View style={{ gap: 5 }}>
      <T weight="Bold" size={14}>
        {label}
      </T>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor="#697E77"
        style={[s.field, rest.multiline && { minHeight: 100, textAlignVertical: 'top' }, style]}
        {...rest}
      />
    </View>
  );
}
export function Art({ id, size }: { id: number; size: number }) {
  if (id === 9)
    return (
      <Image
        accessible={false}
        resizeMode="contain"
        source={require('../assets/bebe.png')}
        style={{ width: size, height: size }}
      />
    );
  return (
    <View style={{ width: size, height: size, overflow: 'hidden' }}>
      <Image
        accessible={false}
        resizeMode="stretch"
        source={require('../assets/brinquedos.png')}
        style={{
          position: 'absolute',
          width: size * 3,
          height: size * 3,
          left: -(id % 3) * size,
          top: -Math.floor(id / 3) * size,
        }}
      />
    </View>
  );
}
export function Like({ on, action }: { on: boolean; action: () => void }) {
  return (
    <Touch
      label={on ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
      selected={on}
      onPress={action}
      style={s.circle}
    >
      <Heart size={22} color={on ? c.coral : c.muted} fill={on ? c.coral : 'transparent'} />
    </Touch>
  );
}
export function Item({
  a,
  open,
  like,
  liked,
  done = false,
}: {
  a: Activity;
  open: () => void;
  like?: () => void;
  liked?: boolean;
  done?: boolean;
}) {
  return (
    <View
      style={[
        s.row,
        {
          backgroundColor: 'white',
          borderRadius: 20,
          borderWidth: 1,
          borderColor: c.line,
          paddingLeft: 10,
          paddingRight: 6,
          gap: 0,
        },
      ]}
    >
      <Touch
        label={a.title}
        onPress={open}
        style={[s.row, { flex: 1, paddingVertical: 10, gap: 13 }]}
      >
        <View style={{ borderRadius: 15, backgroundColor: backgrounds[a.art], padding: 5 }}>
          <Art id={a.art} size={52} />
        </View>
        <View style={{ flex: 1, gap: 5 }}>
          <T weight="Extra" size={16}>
            {a.title}
          </T>
          <View style={[s.row, { gap: 5, flexWrap: 'wrap' }]}>
            {done ? <Check color={c.green} size={15} /> : <Clock3 size={14} color={c.muted} />}
            <T size={13} color={done ? c.green : c.muted} weight="Bold">
              {done ? 'Feita' : `${a.minutes} min`} · {a.category}
            </T>
          </View>
        </View>
        {!like && <ChevronRight size={20} color={c.muted} />}
      </Touch>
      {like && <Like action={like} on={!!liked} />}
    </View>
  );
}
export function Menu({
  icon: Icon,
  title,
  sub,
  action,
  tint = c.pale,
}: {
  icon: LucideIcon;
  title: string;
  sub?: string;
  action: () => void;
  tint?: string;
}) {
  return (
    <Touch label={title} onPress={action} style={[s.row, { gap: 13, minHeight: 64 }]}>
      <View style={[s.circle, { backgroundColor: tint }]}>
        <Icon size={21} color={c.ink} />
      </View>
      <View style={{ flex: 1 }}>
        <T weight="Extra">{title}</T>
        {sub && <Note>{sub}</Note>}
      </View>
      <ChevronRight size={19} color={c.muted} />
    </Touch>
  );
}
