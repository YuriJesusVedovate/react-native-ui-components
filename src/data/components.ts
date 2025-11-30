export type ComponentCategory = 'ui' | 'forms' | 'navigation' | 'feedback' | 'data';

export interface ComponentDoc {
  slug: string;
  name: string;
  description: string;
  category: ComponentCategory;
  code: string;
  props?: {
    name: string;
    type: string;
    required: boolean;
    description: string;
    defaultValue?: string;
  }[];
}

export const categoryLabels: Record<ComponentCategory, string> = {
  ui: 'UI Basics',
  forms: 'Forms',
  navigation: 'Navigation',
  feedback: 'Feedback',
  data: 'Data Display',
};

export const categoryColors: Record<ComponentCategory, string> = {
  ui: '#6366F1',
  forms: '#8B5CF6',
  navigation: '#0EA5E9',
  feedback: '#F59E0B',
  data: '#22C55E',
};

export const components: ComponentDoc[] = [
  {
    slug: 'button',
    name: 'Button',
    description: 'Botão interativo com múltiplas variantes: primary, secondary, outline, ghost.',
    category: 'ui',
    code: `import { Button } from '@/components/ui/Button';

// Primary (default)
<Button onPress={() => {}}>
  Click me
</Button>

// Secondary
<Button variant="secondary" onPress={() => {}}>
  Secondary
</Button>

// Outline
<Button variant="outline" onPress={() => {}}>
  Outline
</Button>

// Ghost
<Button variant="ghost" onPress={() => {}}>
  Ghost
</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>

// Loading state
<Button loading>Loading...</Button>

// Disabled
<Button disabled>Disabled</Button>`,
    props: [
      { name: 'variant', type: "'primary' | 'secondary' | 'outline' | 'ghost'", required: false, description: 'Estilo visual do botão', defaultValue: 'primary' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", required: false, description: 'Tamanho do botão', defaultValue: 'md' },
      { name: 'loading', type: 'boolean', required: false, description: 'Mostra indicador de loading', defaultValue: 'false' },
      { name: 'disabled', type: 'boolean', required: false, description: 'Desabilita interação', defaultValue: 'false' },
      { name: 'onPress', type: '() => void', required: true, description: 'Callback ao pressionar' },
      { name: 'children', type: 'ReactNode', required: true, description: 'Conteúdo do botão' },
    ],
  },
  {
    slug: 'card',
    name: 'Card',
    description: 'Container com sombra e bordas arredondadas para agrupar conteúdo.',
    category: 'ui',
    code: `import { Card } from '@/components/ui/Card';

// Basic card
<Card>
  <Text>Card content</Text>
</Card>

// Pressable card
<Card onPress={() => {}}>
  <Text>Clickable card</Text>
</Card>

// Custom padding
<Card padding="lg">
  <Text>Large padding</Text>
</Card>`,
    props: [
      { name: 'children', type: 'ReactNode', required: true, description: 'Conteúdo do card' },
      { name: 'onPress', type: '() => void', required: false, description: 'Torna o card clicável' },
      { name: 'padding', type: "'sm' | 'md' | 'lg'", required: false, description: 'Espaçamento interno', defaultValue: 'md' },
    ],
  },
  {
    slug: 'text-input',
    name: 'TextInput',
    description: 'Campo de entrada de texto com label, placeholder e estado de erro.',
    category: 'forms',
    code: `import { TextInput } from '@/components/ui/TextInput';

// Basic
<TextInput
  label="Email"
  placeholder="Digite seu email"
  value={email}
  onChangeText={setEmail}
/>

// With error
<TextInput
  label="Password"
  error="Senha muito curta"
  secureTextEntry
/>

// With icon
<TextInput
  label="Search"
  leftIcon="search"
/>`,
    props: [
      { name: 'label', type: 'string', required: false, description: 'Label acima do input' },
      { name: 'error', type: 'string', required: false, description: 'Mensagem de erro' },
      { name: 'leftIcon', type: 'string', required: false, description: 'Ícone à esquerda' },
    ],
  },
  {
    slug: 'badge',
    name: 'Badge',
    description: 'Tag colorida para destacar status ou categorias.',
    category: 'ui',
    code: `import { Badge } from '@/components/ui/Badge';

// Variants
<Badge>Default</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="error">Error</Badge>
<Badge variant="info">Info</Badge>`,
    props: [
      { name: 'variant', type: "'default' | 'success' | 'warning' | 'error' | 'info'", required: false, description: 'Cor do badge', defaultValue: 'default' },
      { name: 'children', type: 'ReactNode', required: true, description: 'Texto do badge' },
    ],
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    description: 'Imagem circular para representar usuários, com fallback para iniciais.',
    category: 'ui',
    code: `import { Avatar } from '@/components/ui/Avatar';

// With image
<Avatar
  source={{ uri: 'https://example.com/avatar.jpg' }}
  size="md"
/>

// With initials fallback
<Avatar
  name="John Doe"
  size="lg"
/>

// Sizes
<Avatar size="sm" name="A" />
<Avatar size="md" name="B" />
<Avatar size="lg" name="C" />`,
    props: [
      { name: 'source', type: 'ImageSourcePropType', required: false, description: 'Fonte da imagem' },
      { name: 'name', type: 'string', required: false, description: 'Nome para gerar iniciais' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", required: false, description: 'Tamanho do avatar', defaultValue: 'md' },
    ],
  },
  {
    slug: 'switch',
    name: 'Switch',
    description: 'Toggle para alternar entre dois estados (on/off).',
    category: 'forms',
    code: `import { Switch } from '@/components/ui/Switch';

const [enabled, setEnabled] = useState(false);

<Switch
  value={enabled}
  onValueChange={setEnabled}
  label="Notifications"
/>`,
    props: [
      { name: 'value', type: 'boolean', required: true, description: 'Estado atual' },
      { name: 'onValueChange', type: '(value: boolean) => void', required: true, description: 'Callback ao mudar' },
      { name: 'label', type: 'string', required: false, description: 'Label do switch' },
      { name: 'disabled', type: 'boolean', required: false, description: 'Desabilita interação' },
    ],
  },
  {
    slug: 'spinner',
    name: 'Spinner',
    description: 'Indicador de loading circular animado.',
    category: 'feedback',
    code: `import { Spinner } from '@/components/ui/Spinner';

// Default
<Spinner />

// Sizes
<Spinner size="sm" />
<Spinner size="md" />
<Spinner size="lg" />

// Custom color
<Spinner color="#6366F1" />`,
    props: [
      { name: 'size', type: "'sm' | 'md' | 'lg'", required: false, description: 'Tamanho do spinner', defaultValue: 'md' },
      { name: 'color', type: 'string', required: false, description: 'Cor do spinner' },
    ],
  },
  {
    slug: 'divider',
    name: 'Divider',
    description: 'Linha separadora horizontal ou vertical.',
    category: 'ui',
    code: `import { Divider } from '@/components/ui/Divider';

// Horizontal (default)
<Divider />

// With spacing
<Divider spacing="lg" />

// With label
<Divider label="OR" />`,
    props: [
      { name: 'spacing', type: "'sm' | 'md' | 'lg'", required: false, description: 'Espaçamento vertical', defaultValue: 'md' },
      { name: 'label', type: 'string', required: false, description: 'Texto central' },
    ],
  },
  {
    slug: 'calendar',
    name: 'Calendar',
    description: 'Calendário interativo com seleção de data única, intervalo ou múltiplas datas. Suporta datas desabilitadas, marcadores de eventos e navegação por swipe.',
    category: 'forms',
    code: `import { Calendar } from '@/components/ui/Calendar';

// Seleção de data única
const [date, setDate] = useState<Date | null>(null);

<Calendar
  mode="single"
  selectedDate={date}
  onDateSelect={setDate}
/>

// Seleção de intervalo
const [range, setRange] = useState({ start: null, end: null });

<Calendar
  mode="range"
  selectedRange={range}
  onRangeSelect={setRange}
/>

// Múltiplas datas
const [dates, setDates] = useState<Date[]>([]);

<Calendar
  mode="multiple"
  selectedDates={dates}
  onMultipleSelect={setDates}
/>

// Com datas desabilitadas e eventos
<Calendar
  disabledDates={[new Date(2025, 11, 25)]}
  events={[
    { date: new Date(2025, 11, 24), color: '#22C55E' }
  ]}
/>`,
    props: [
      { name: 'mode', type: "'single' | 'range' | 'multiple'", required: false, description: 'Modo de seleção', defaultValue: 'single' },
      { name: 'selectedDate', type: 'Date | null', required: false, description: 'Data selecionada (modo single)' },
      { name: 'selectedRange', type: '{ start: Date | null; end: Date | null }', required: false, description: 'Intervalo selecionado (modo range)' },
      { name: 'selectedDates', type: 'Date[]', required: false, description: 'Datas selecionadas (modo multiple)' },
      { name: 'onDateSelect', type: '(date: Date) => void', required: false, description: 'Callback para modo single' },
      { name: 'onRangeSelect', type: '(range: { start: Date; end: Date }) => void', required: false, description: 'Callback para modo range' },
      { name: 'onMultipleSelect', type: '(dates: Date[]) => void', required: false, description: 'Callback para modo multiple' },
      { name: 'onMonthChange', type: '(date: Date) => void', required: false, description: 'Callback ao mudar de mês' },
      { name: 'minDate', type: 'Date', required: false, description: 'Data mínima selecionável' },
      { name: 'maxDate', type: 'Date', required: false, description: 'Data máxima selecionável' },
      { name: 'disabledDates', type: 'Date[]', required: false, description: 'Datas desabilitadas' },
      { name: 'events', type: 'CalendarEvent[]', required: false, description: 'Marcadores de eventos' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", required: false, description: 'Tamanho do calendário', defaultValue: 'md' },
    ],
  },
];

export const getComponentBySlug = (slug: string): ComponentDoc | undefined => {
  return components.find((c) => c.slug === slug);
};

export const getComponentsByCategory = (category: ComponentCategory): ComponentDoc[] => {
  return components.filter((c) => c.category === category);
};
