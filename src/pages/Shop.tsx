import {lazy, Suspense, useEffect, useState, type CSSProperties, type ReactNode} from 'react';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Grid, GridSpan} from '@astryxdesign/core/Grid';
import {Heading} from '@astryxdesign/core/Heading';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {HStack, Layout, LayoutContent, LayoutFooter, VStack} from '@astryxdesign/core/Layout';
import {Link} from '@astryxdesign/core/Link';
import {Section} from '@astryxdesign/core/Section';
import {SelectableCard} from '@astryxdesign/core/SelectableCard';
import {SelectableCardGroup} from '@astryxdesign/core/SelectableCardGroup';
import {Slider} from '@astryxdesign/core/Slider';
import {Text} from '@astryxdesign/core/Text';
import {TextArea} from '@astryxdesign/core/TextArea';
import {MediaTheme} from '@astryxdesign/core/theme';
import {useToast} from '@astryxdesign/core/Toast';
import beads from '../assets/beads.webp';
import cut from '../assets/cut.webp';
import hero from '../assets/hero.webp';
import heroPhone from '../assets/phone.webp';
import kada from '../assets/kada.webp';
import mark from '../assets/mark.webp';
import plain from '../assets/plain.webp';
import ring from '../assets/ring.webp';
import rope from '../assets/rope.webp';
import {Reveal} from '../motion/Reveal';
import {Tilt} from '../motion/Tilt';
import {mapHref, nearestSize, shop, sizes, whatsappHref} from '../shop';
import type {BangleStyle} from '../three/bangles';
import {Shrine} from './Shrine';

// The 3D code loads after the page, over still pictures of the same thing.
const HeroStage = lazy(() => import('../three/HeroStage'));
const BangleViewer = lazy(() => import('../three/BangleViewer'));

const styles: {id: BangleStyle; name: string; note: string; ask: string; image: string}[] = [
  {id: 'plain', name: 'Plain round', note: 'Thin, worn in sets', ask: 'plain round bangles', image: plain},
  {id: 'rope', name: 'Rope twist', note: 'Strands wound together', ask: 'rope twist bangles', image: rope},
  {id: 'kada', name: 'Broad kada', note: 'One wide, patterned band', ask: 'a broad kada', image: kada},
  {id: 'beads', name: 'Beaded', note: 'A row of small round beads', ask: 'beaded bangles', image: beads},
  {id: 'cut', name: 'Faceted', note: 'Flat cuts that catch light', ask: 'faceted bangles', image: cut},
];

const cover: CSSProperties = {display: 'block', width: '100%', height: '100%', objectFit: 'cover'};
const band: CSSProperties = {
  boxSizing: 'border-box',
  width: '100%',
  paddingInline: 'max(var(--spacing-6), calc((100% - 1200px) / 2))',
  paddingBlock: 'clamp(var(--spacing-12), 8vw, calc(var(--spacing-12) * 2))',
};

/** One page band: full-width ground, content held to a shared 1200 column. */
function Band({id, velvet, isTiled, children}: {id?: string; velvet?: boolean; isTiled?: boolean; children: ReactNode}) {
  return (
    <Section id={id} variant={velvet ? 'velvet' : 'transparent'} padding={0} style={{scrollMarginTop: 'var(--spacing-10)'}}>
      <VStack style={band}>
        {isTiled ? children : <Reveal>{velvet ? <MediaTheme mode="dark">{children}</MediaTheme> : children}</Reveal>}
      </VStack>
    </Section>
  );
}

/** A tile in the visit grid: it arrives on its own and leans toward the mouse. */
function Tile({children, delay, isVelvet}: {children: ReactNode; delay?: number; isVelvet?: boolean}) {
  const body = (
    <VStack gap={4} vAlign="center" style={{height: '100%'}}>
      {children}
    </VStack>
  );
  return (
    <Reveal delay={delay} style={{height: '100%'}}>
      <Tilt max={4} style={{height: '100%'}}>
        <Card padding={8} height="100%" elevation="med" style={isVelvet ? {backgroundColor: 'var(--shop-velvet)'} : undefined}>
          {isVelvet ? <MediaTheme mode="dark">{body}</MediaTheme> : body}
        </Card>
      </Tilt>
    </Reveal>
  );
}

function Hero({isPhone}: {isPhone: boolean}) {
  // Below 900 the words no longer fit beside the picture, so they stack above it.
  const isStacked = useMediaQuery('(max-width: 899px)');
  const words = (
    <VStack gap={6}>
      <VStack gap={4}>
        <Heading level={1} type="display-1" textWrap="balance">
          {shop.name}
        </Heading>
        <Text type="large" weight="normal" as="p" textWrap="pretty">
          Bangles and jewellery on Station Road, Kalwa West, opposite Saraswat Bank.
        </Text>
      </VStack>
      <HStack gap={3} wrap="wrap">
        <Button label="Call the shop" size="lg" variant="primary" href={shop.phoneHref} />
        <Button label="Get directions" size="lg" href={mapHref} target="_blank" rel="noreferrer" />
      </HStack>
    </VStack>
  );
  const alt = 'Illustration of patterned, twisted and beaded gold-coloured bangles on red velvet display rolls';
  if (isStacked) {
    return (
      <Section id="top" variant="velvet" padding={0}>
        <MediaTheme mode="dark">
          <VStack style={{padding: 'var(--spacing-10) var(--spacing-6)'}}>{words}</VStack>
        </MediaTheme>
        <AspectRatio ratio={isPhone ? 1 : 16 / 9}>
          <img src={isPhone ? heroPhone : hero} alt={alt} style={{...cover, objectPosition: 'bottom'}} />
        </AspectRatio>
      </Section>
    );
  }
  return (
    <Section id="top" variant="velvet" padding={0} style={{position: 'relative', overflow: 'hidden'}}>
      <img src={hero} alt={alt} style={{...cover, position: 'absolute', inset: 0, objectPosition: 'left center'}} />
      <Suspense>
        <HeroStage style={{...cover, position: 'absolute', inset: 0, objectPosition: 'left center'}} />
      </Suspense>
      <MediaTheme mode="dark">
        <VStack vAlign="center" style={{position: 'relative', minHeight: 'min(86dvh, 56vw)', boxSizing: 'border-box', width: '34%', minWidth: 300, paddingInlineStart: 'max(var(--spacing-6), 2.6vw)'}}>{words}</VStack>
      </MediaTheme>
    </Section>
  );
}

function SizeFinder({mm, onChange, kind}: {mm: number; onChange: (mm: number) => void; kind: BangleStyle}) {
  const size = nearestSize(mm);
  const [isLive, setIsLive] = useState(false);
  return (
    <Grid columns={{minWidth: 320, max: 2}} gap={10} align="center">
      <VStack gap={6}>
        <Heading level={2} type="display-2" textWrap="balance">
          Find your bangle size
        </Heading>
        <Text type="large" weight="normal" as="p" color="secondary" textWrap="pretty">
          Take a bangle that fits you. Measure straight across the inside, edge to edge.
        </Text>
        <Slider
          label="Inside width"
          min={52}
          max={69}
          step={0.5}
          value={mm}
          onChange={onChange}
          valueDisplay="text"
          formatValue={(v) => `${v} mm`}
        />
        <HStack gap={4} vAlign="center">
          <Text type="display-1" weight="semibold" color="accent" hasTabularNumbers aria-live="polite">
            {size.label}
          </Text>
          <Text as="p" color="secondary">
            is your nearest size, {size.mm.toFixed(1)} mm across. Sizes go up in steps of about 3 mm, so try one on
            at the shop before you buy.
          </Text>
        </HStack>
      </VStack>
      <VStack gap={2}>
        <Section variant="velvet" padding={0} style={{borderRadius: 'var(--radius-page)', overflow: 'hidden'}}>
          <AspectRatio ratio={1}>
            <img
              src={ring}
              alt=""
              style={{...cover, objectFit: 'contain', transform: `scale(${mm / 80})`, opacity: isLive ? 0 : 1, transition: 'opacity var(--duration-medium) var(--ease-standard)'}}
            />
            <Suspense>
              <BangleViewer kind={kind} scale={mm / 60} onReady={() => setIsLive(true)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}} />
            </Suspense>
          </AspectRatio>
        </Section>
        <Text color="secondary" justify="center" display="block">
          {isLive ? 'Drag to turn the bangle' : ' '}
        </Text>
      </VStack>
    </Grid>
  );
}

export default function Shop() {
  const isPhone = useMediaQuery('(max-width: 767px)');
  const showToast = useToast();
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = '';
    };
  }, []);
  const [styleId, setStyleId] = useState<BangleStyle>('kada');
  const [mm, setMm] = useState(Math.round(sizes[2].mm * 2) / 2);
  const chosen = styles.find((s) => s.id === styleId)!;
  const note = `Hello, I am looking for ${chosen.ask} in size ${nearestSize(mm).label}. Do you have this in the shop? What is the full price today, with making charges?`;

  // Follows the chosen style and size until the visitor types their own words.
  const [draft, setDraft] = useState<string | null>(null);
  const message = draft ?? note;

  const copy = async (text: string, done: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast({body: done});
    } catch {
      showToast({body: 'Could not copy. Select the text and copy it instead.', type: 'error'});
    }
  };

  return (
    <Layout
      height="auto"
      content={
        <LayoutContent padding={0}>
          <Hero isPhone={isPhone} />

          <Band id="maa-aashapura">
            <Grid columns={{minWidth: 320, max: 2}} gap={10} align="center">
              <VStack gap={4}>
                <Heading level={2} type="display-1" textWrap="balance">
                  Maa Aashapura
                </Heading>
                <Text type="large" weight="normal" as="p" color="secondary" textWrap="pretty">
                  The shop carries the name of the goddess Aashapura, the one who fulfils wishes.
                </Text>
              </VStack>
              <Shrine />
            </Grid>
          </Band>

          <Band id="styles">
            <VStack gap={8}>
              <VStack gap={3}>
                <Heading level={2} type="display-2" textWrap="balance">
                  Which bangle do you have in mind?
                </Heading>
                <Text type="large" weight="normal" as="p" color="secondary" textWrap="pretty">
                  These are five common styles. Pick the closest one, then ask the shop what it has.
                </Text>
              </VStack>
              <SelectableCardGroup
                label="Bangle style"
                isLabelHidden
                value={styleId}
                onChange={(id) => setStyleId(id as BangleStyle)}
                controlStyle={{display: 'grid', gridTemplateColumns: `repeat(${isPhone ? 2 : 5}, minmax(0, 1fr))`, gap: 'var(--spacing-4)'}}>
                {styles.map((s) => (
                  <Tilt key={s.id} max={9}>
                  <SelectableCard value={s.id} label={s.name} padding={0} renderIndicator={() => null}>
                    <AspectRatio ratio={1}>
                      <img src={s.image} alt="" style={cover} />
                    </AspectRatio>
                    <VStack gap={1} style={{padding: 'var(--spacing-4)'}}>
                        <Text weight="semibold">{s.name}</Text>
                        <Text color="secondary">{s.note}</Text>
                      </VStack>
                  </SelectableCard>
                  </Tilt>
                ))}
              </SelectableCardGroup>
            </VStack>
          </Band>

          <Band id="size">
            <SizeFinder mm={mm} onChange={setMm} kind={styleId} />
          </Band>

          <Band id="message" velvet>
            <Grid columns={{minWidth: 320, max: 2}} gap={10} align="center">
              <VStack gap={4}>
                <Heading level={2} type="display-2" textWrap="balance">
                  Message the shop on WhatsApp
                </Heading>
                <Text type="large" weight="normal" as="p" textWrap="pretty">
                  We have written a first message from the style and size you picked. Change anything you like.
                </Text>
              </VStack>
              <VStack gap={4}>
                <TextArea label="Your message" size="lg" rows={5} value={message} onChange={(v) => setDraft(v)} />
                <HStack gap={3} wrap="wrap">
                  <Button label="Open WhatsApp chat" size="lg" variant="primary" href={whatsappHref(message)} target="_blank" rel="noreferrer" />
                  {draft !== null && draft !== note && (
                    <Button label="Use the suggested message" size="lg" onClick={() => setDraft(null)} />
                  )}
                </HStack>
                <Text as="p" color="secondary">
                  This opens a chat with {shop.phone}. Nothing is sent until you press send in WhatsApp.
                </Text>
              </VStack>
            </Grid>
          </Band>

          <Band id="hallmark">
            <Grid columns={{minWidth: 320, max: 2}} gap={10} align="center">
              <AspectRatio ratio={4 / 3} style={{borderRadius: 'var(--radius-container)', overflow: 'hidden'}}>
                <img src={mark} alt="Illustration of the inside of a gold bangle, marked 22K916 and AB12C3" style={cover} />
              </AspectRatio>
              <VStack gap={6}>
                <Heading level={2} type="display-2" textWrap="balance">
                  Buying gold? Look inside first
                </Heading>
                <Text type="large" weight="normal" as="p" textWrap="pretty">
                  Hallmarked gold in India carries the BIS logo, the purity, and a six-character code called
                  the HUID. “22K916” means 22 carat, or 91.6% gold.
                </Text>
                <Text as="p" color="secondary" textWrap="pretty">
                  You can check a HUID in the BIS Care app. The picture shows a made-up code, without the
                  logo. Ask the shop to show you the mark on the piece you want.
                </Text>
              </VStack>
            </Grid>
          </Band>

          <Band id="visit" isTiled>
            <Grid columns={isPhone ? 1 : 6} gap={4}>
              <GridSpan columns={isPhone ? 1 : 4}>
                <Tile>
                  <Heading level={2} type="display-2" textWrap="balance">
                    Opposite Saraswat Bank, on Station Road
                  </Heading>
                  <Text type="large" weight="normal" as="p" color="secondary" textWrap="pretty">
                    {shop.address}
                  </Text>
                  <HStack gap={3} wrap="wrap">
                    <Button label="Get directions" size="lg" variant="primary" href={mapHref} target="_blank" rel="noreferrer" />
                    <Button label="Copy the address" size="lg" onClick={() => copy(`${shop.name}, ${shop.address}`, 'Address copied')} />
                  </HStack>
                </Tile>
              </GridSpan>
              <GridSpan columns={isPhone ? 1 : 2}>
                <Tile delay={90}>
                  <Heading level={2} type="display-2">
                    Closes at {shop.closes}
                  </Heading>
                  <Text as="p" color="secondary" textWrap="pretty">
                    That is the closing time on Google. Hours can change on holidays and festival days, so call before a
                    long trip.
                  </Text>
                </Tile>
              </GridSpan>
              <GridSpan columns={isPhone ? 1 : 2}>
                <Tile>
                  <Text type="display-1" weight="semibold" color="accent" aria-hidden="true">
                    {shop.rating}
                  </Text>
                  <Heading level={2}>Rated {shop.rating} out of 5 on Google</Heading>
                  <Text as="p" color="secondary">
                    From {shop.reviews} reviews, as of December 2026.
                  </Text>
                  <Link href={mapHref} target="_blank" rel="noreferrer">
                    Read the reviews on Google
                  </Link>
                </Tile>
              </GridSpan>
              <GridSpan columns={isPhone ? 1 : 4}>
                <Tile delay={90} isVelvet>
                  <Heading level={2}>Speak to the shop</Heading>
                  <Link href={shop.phoneHref} color="inherit">
                    <Text type="display-1" weight="semibold" color="accent" hasTabularNumbers>
                      {shop.phone}
                    </Text>
                  </Link>
                </Tile>
              </GridSpan>
            </Grid>
          </Band>
        </LayoutContent>
      }
      footer={
        <LayoutFooter padding={0}>
          <VStack style={{...band, paddingBlock: 'var(--spacing-6)'}}>
          <Text color="secondary">
            {shop.name}, Kalwa West, Thane. The pictures on this page are illustrations, not items in stock.
          </Text>
          </VStack>
        </LayoutFooter>
      }
    />
  );
}
