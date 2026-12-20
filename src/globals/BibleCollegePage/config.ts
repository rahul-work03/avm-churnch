import type { GlobalConfig } from 'payload'
import { anyone } from '../../access/anyone'
import { adminsOrEditors } from '../../access/adminsOrEditors'
import { createGlobalRevalidateHook } from '@/utilities/revalidateGlobal'

const DEFAULT_SCENES_ROW1 = [
  {
    imageFallback: '/scenes_of_bible_college/image_1.png',
    alt: 'Bible College Scenic View 1',
  },
  {
    imageFallback: '/scenes_of_bible_college/image_2.png',
    alt: 'Bible College Scenic View 2',
  },
  {
    imageFallback: '/scenes_of_bible_college/image_3.png',
    alt: 'Bible College Scenic View 3',
  },
  {
    imageFallback: '/scenes_of_bible_college/image_4.png',
    alt: 'Bible College Scenic View 4',
  },
  {
    imageFallback: '/scenes_of_bible_college/image_5.png',
    alt: 'Bible College Scenic View 5',
  },
]

const DEFAULT_SCENES_ROW2 = [
  {
    imageFallback: '/scenes_of_bible_college/image_6.png',
    alt: 'Bible College Scenic View 6',
  },
  {
    imageFallback: '/scenes_of_bible_college/image_7.png',
    alt: 'Bible College Scenic View 7',
  },
  {
    imageFallback: '/scenes_of_bible_college/image_8.png',
    alt: 'Bible College Scenic View 8',
  },
  {
    imageFallback: '/scenes_of_bible_college/image_9.png',
    alt: 'Bible College Scenic View 9',
  },
]

export const BibleCollegePageGlobal: GlobalConfig = {
  slug: 'bible-college-page',
  access: {
    read: anyone,
    update: adminsOrEditors,
  },
  admin: {
    group: 'Website Settings',
  },
  hooks: {
    beforeRead: [
      ({ doc }) => {
        if (!doc) return doc
        return {
          ...doc,
          scenesRow1: doc.scenesRow1 && doc.scenesRow1.length > 0 ? doc.scenesRow1 : DEFAULT_SCENES_ROW1,
          scenesRow2: doc.scenesRow2 && doc.scenesRow2.length > 0 ? doc.scenesRow2 : DEFAULT_SCENES_ROW2,
        }
      },
    ],
    afterChange: [createGlobalRevalidateHook('/bible-college', 'bible-college-page')],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Hero & Overview',
          fields: [
            {
              name: 'heroHeaderTitle',
              type: 'text',
              label: 'Header Title',
              defaultValue: 'BIBLE COLLEGE',
            },
            {
              name: 'heroDescription',
              type: 'textarea',
              label: 'Intro Description Paragraph',
              defaultValue:
                "Welcome to a place where the Word of God comes alive and transforms lives from within. Here, you will be abided in truth, strengthened in faith, and equipped with spiritual wisdom to walk in God's purpose. Through dedicated teaching, revelation, and guidance, you will grow deeper in your relationship with Christ and discover the power of His Word working in your life. This is more than learning—it is a journey of becoming who God has called you to be.",
            },
            {
              name: 'heroVideo',
              type: 'upload',
              relationTo: 'media',
              label: 'Hero Video (Primary - MP4 / WebM)',
              filterOptions: {
                mimeType: { contains: 'video' },
              },
              admin: {
                description:
                  'Upload a video to play in the hero banner. Falls back to the Hero Photo below while loading or if no video is provided.',
              },
            },
            {
              name: 'bannerVideoUrl',
              type: 'text',
              label: 'External Banner Video Stream URL (Optional)',
              admin: {
                description:
                  'Direct MP4/WebM URL used if no uploaded Hero Video is selected above.',
              },
            },
            {
              name: 'heroVideoFallback',
              type: 'text',
              label: 'Fallback Hero Video Path (Optional MP4/WebM)',
            },
            {
              name: 'heroBannerImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Bible College Hero Photo (Fallback & Video Poster)',
              filterOptions: {
                mimeType: { contains: 'image' },
              },
              admin: {
                description:
                  'Displayed as the poster frame while the video loads, and as the fallback hero image when no video is set or if playback fails.',
              },
            },
            {
              name: 'heroBannerFallback',
              type: 'text',
              label: 'Fallback Banner Image Path',
              defaultValue: '/bible_college_hero.png',
            },
            {
              name: 'heroBannerAlt',
              type: 'text',
              label: 'Banner Alt Text',
              defaultValue: 'Bible College - Ankur Narula Ministries',
            },
            {
              name: 'heroSubtitle',
              type: 'text',
              label: 'Subtitle Under Hero Video / Photo',
              defaultValue:
                'Equipping believers with the Word of God to walk in truth, power, and purpose.',
            },
          ],
        },
        {
          label: 'Scenes Gallery',
          fields: [
            {
              name: 'scenesHeaderTitle',
              type: 'text',
              label: 'Section Header Title',
              defaultValue: 'SCENES OF BIBLE COLLEGE',
            },
            {
              name: 'scenesRow1',
              type: 'array',
              label: 'Row 1 Photos (Moving Left)',
              defaultValue: DEFAULT_SCENES_ROW1,
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Photo',
                },
                {
                  name: 'imageFallback',
                  type: 'text',
                  label: 'Fallback Image Path',
                },
                {
                  name: 'alt',
                  type: 'text',
                  label: 'Alt Text',
                },
              ],
            },
            {
              name: 'scenesRow2',
              type: 'array',
              label: 'Row 2 Photos (Moving Right)',
              defaultValue: DEFAULT_SCENES_ROW2,
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Photo',
                },
                {
                  name: 'imageFallback',
                  type: 'text',
                  label: 'Fallback Image Path',
                },
                {
                  name: 'alt',
                  type: 'text',
                  label: 'Alt Text',
                },
              ],
            },
          ],
        },
        {
          label: 'What is & Vision',
          fields: [
            {
              name: 'whatIsCardTitle',
              type: 'text',
              label: 'Card 1 Title',
              defaultValue: 'What is Bible College?',
            },
            {
              name: 'whatIsCardDescription',
              type: 'textarea',
              label: 'Card 1 Narrative Description',
              defaultValue:
                "Bible College is a dedicated place of learning where individuals are trained in the Word of God, spiritual disciplines, and Christian leadership. It is designed to equip believers with a deeper understanding of Scripture, helping them grow in faith, wisdom, and maturity. Here, students are nurtured to live out God's calling and serve effectively in ministry and everyday life.",
            },
            {
              name: 'visionCardTitle',
              type: 'text',
              label: 'Card 2 Title',
              defaultValue: 'Purpose & vision',
            },
            {
              name: 'purposeParagraph',
              type: 'textarea',
              label: 'Purpose Statement Paragraph',
              defaultValue:
                'The purpose of The Christ Bible College is to raise and train strong, faithful, and committed workers for the Kingdom of God. To walk in obedience, humility, love, and holiness, while growing in spiritual maturity, biblical understanding, and godly character.',
            },
            {
              name: 'visionParagraph',
              type: 'textarea',
              label: 'Vision Statement Paragraph',
              defaultValue:
                'The vision of The Christ Bible College is to raise a generation that will make disciples, impact communities, reach the nations, and reflect the love of Jesus wherever God calls them. To carry the heart, character, and message of Jesus Christ to the world.',
            },
          ],
        },
      ],
    },
  ],
}
