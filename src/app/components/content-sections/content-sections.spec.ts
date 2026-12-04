import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContentSections } from './content-sections';
import { ContentSection, ImageAsset } from '../../models/content';

const image = (name: string, caption?: string): ImageAsset => ({
  src: `/images/test/${name}.webp`,
  alt: `Alt of ${name}`,
  width: 1600,
  height: 900,
  caption,
});

describe('ContentSections', () => {
  let fixture: ComponentFixture<ContentSections>;

  async function render(sections: ContentSection[]): Promise<HTMLElement> {
    await TestBed.configureTestingModule({
      imports: [ContentSections],
    }).compileComponents();

    fixture = TestBed.createComponent(ContentSections);
    fixture.componentRef.setInput('sections', sections);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('should render nothing without sections', async () => {
    const host = await render([]);

    expect(host.querySelector('section')).toBeNull();
  });

  it('should render each section with an h3 heading', async () => {
    const host = await render([
      { heading: 'First', blocks: [] },
      { heading: 'Second', blocks: [] },
    ]);

    const headings = [...host.querySelectorAll('section > h3')].map((h) => h.textContent?.trim());
    expect(headings).toEqual(['First', 'Second']);
  });

  it('should keep paragraphs and images in the order of the blocks', async () => {
    const host = await render([
      {
        heading: 'Mixed',
        blocks: [
          { type: 'paragraph', text: 'P1' },
          { type: 'images', images: [image('a'), image('b')] },
          { type: 'paragraph', text: 'P2' },
          { type: 'paragraph', text: 'P3' },
          { type: 'images', images: [image('c')] },
        ],
      },
    ]);

    const order = [...host.querySelectorAll('section > p, section > div')].map((el) =>
      el.tagName === 'P' ? el.textContent?.trim() : `${el.querySelectorAll('img').length} img`,
    );
    expect(order).toEqual(['P1', '2 img', 'P2', 'P3', '1 img']);
  });

  it('should use two columns only when a block has several images', async () => {
    const host = await render([
      {
        heading: 'Grids',
        blocks: [
          { type: 'images', images: [image('a'), image('b')] },
          { type: 'images', images: [image('c')] },
        ],
      },
    ]);

    const [pair, single] = host.querySelectorAll('section > div');
    expect(pair.classList).toContain('sm:grid-cols-2');
    expect(single.classList).not.toContain('sm:grid-cols-2');
    expect(single.classList).toContain('grid');
  });

  it('should render images with alt, size and an optional caption', async () => {
    const host = await render([
      {
        heading: 'Images',
        blocks: [{ type: 'images', images: [image('a', 'Caption A'), image('b')] }],
      },
    ]);

    const [first, second] = host.querySelectorAll('figure');
    const img = first.querySelector('img')!;
    expect(img.getAttribute('src')).toBe('/images/test/a.webp');
    expect(img.getAttribute('alt')).toBe('Alt of a');
    expect(img.getAttribute('width')).toBe('1600');
    expect(img.getAttribute('height')).toBe('900');
    expect(img.getAttribute('loading')).toBe('lazy');
    expect(first.querySelector('figcaption')?.textContent).toContain('Caption A');
    expect(second.querySelector('figcaption')).toBeNull();
  });
});
