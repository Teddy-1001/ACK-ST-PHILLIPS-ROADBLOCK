import express from 'express'
import { fellowships } from '../data/fellowships.js'
import { leadership } from '../data/leadership.js'
import { ministries, PARISH_CONTACT } from '../data/ministries.js'
import { sermons } from '../data/sermons.js'

const router = express.Router()
router.use(express.urlencoded({ extended: true }))

const schedules = [
    { id: 1, title: 'English Service', day: 'Sunday', start_time: '08:00 AM', end_time: '09:00 AM', location: 'Main Sanctuary', description: 'Sunday worship service', is_active: true },
    { id: 2, title: 'Kiswahili Service', day: 'Sunday', start_time: '10:00 AM', end_time: '12:30 PM', location: 'Main Sanctuary', description: 'Kiswahili worship service', is_active: true },
    { id: 3, title: 'Sunday School & Teens', day: 'Sunday', start_time: '09:00 AM', end_time: '11:00 AM', location: "Children's Church", description: 'Children and teenagers fellowship', is_active: true },
    { id: 4, title: 'Estate Fellowships', day: 'Wednesday', start_time: '02:00 PM', end_time: '04:00 PM', location: 'Various Estates', description: 'Community fellowship meetings', is_active: true }
]

export const galleryItems = [
    { id: 1, title: 'Sunday worship', category: 'Worship', image: '/images/DSC_0880.JPG', caption: 'Gathering together in worship.' },
    { id: 2, title: 'Church community', category: 'Community', image: '/images/DSC_0881.JPG', caption: 'Life and fellowship at St. Phillips.' },
    { id: 3, title: 'Choir ministry', category: 'Ministry', image: '/images/DSC_0895.JPG', caption: 'Our parish choir in service.' },
    { id: 4, title: 'Sunday School', category: 'Ministry', image: '/images/DSC_0914.JPG', caption: 'Growing in faith together.' },
    { id: 5, title: 'Parish gathering', category: 'Community', image: '/images/DSC_0919.JPG', caption: 'A moment from our church family.' }
]

const parishContact = PARISH_CONTACT

const settings = {
    churchName: 'ACK St. Phillips Roadblock Church',
    tagline: 'Growing in faith, serving with love',
    address: 'Uganda Road, Behind Rubis, Roadblock — Eldoret',
    sundayEnglish: '8:00 AM',
    sundayKiswahili: '10:00 AM'
}

const fields = (items) => items.map(([key, label, type = 'text', required = false, options]) => ({
    key, label, type, required, options
}))

const collections = {
    leadership: {
        title: 'Church Leadership',
        singular: 'Leader',
        description: 'Manage the people and profiles displayed on your church leadership page.',
        records: leadership,
        fields: fields([
            ['name', 'Full name', 'text', true],
            ['position', 'Position', 'text', true],
            ['category', 'Category', 'select', true, ['Clergy', 'Administration', 'Church Leadership', 'Ministry Leadership']],
            ['phone', 'Phone number', 'tel'],
            ['email', 'Email address', 'email'],
            ['image', 'Profile image URL or path'],
            ['bio', 'Biography', 'textarea'],
            ['featured', 'Feature on website', 'checkbox'],
            ['is_active', 'Active', 'checkbox']
        ]),
        columns: ['name', 'position', 'category', 'phone', 'is_active']
    },
    schedules: {
        title: 'Service Schedules',
        singular: 'Schedule',
        description: 'Manage worship services, fellowships, meetings and other activities.',
        records: schedules,
        fields: fields([
            ['title', 'Activity name', 'text', true],
            ['day', 'Day', 'select', true, ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']],
            ['start_time', 'Start time', 'text', true],
            ['end_time', 'End time', 'text', true],
            ['location', 'Location'],
            ['description', 'Description', 'textarea'],
            ['is_active', 'Display on website', 'checkbox']
        ]),
        columns: ['title', 'day', 'start_time', 'end_time', 'location', 'is_active']
    },
    ministries: {
        title: 'Ministries',
        singular: 'Ministry',
        description: 'Update the ministry directory and the details shown on each ministry page.',
        records: ministries,
        fields: fields([
            ['name', 'Ministry name', 'text', true],
            ['type', 'Ministry type', 'text', true],
            ['description', 'Description', 'textarea', true],
            ['meetingDay', 'Meeting day'],
            ['time', 'Meeting time'],
            ['location', 'Meeting location'],
            ['leader', 'Ministry leader'],
            ['image', 'Image URL or path']
        ]),
        columns: ['name', 'type', 'meetingDay', 'time', 'location', 'leader']
    },
    fellowships: {
        title: 'Fellowships',
        singular: 'Fellowship',
        description: 'Manage estate and parish fellowship groups shown on the public website.',
        records: fellowships,
        fields: fields([
            ['title', 'Fellowship name', 'text', true],
            ['estate', 'Estate / area', 'text', true],
            ['description', 'Description', 'textarea', true],
            ['day', 'Meeting day'],
            ['time', 'Meeting time'],
            ['location', 'Meeting location'],
            ['leader', 'Leader'],
            ['phone', 'Contact phone', 'tel'],
            ['image', 'Image URL or path']
        ]),
        columns: ['title', 'estate', 'day', 'time', 'location', 'leader']
    },
    sermons: {
        title: 'Sermons',
        singular: 'Sermon',
        description: 'Manage sermon details and the videos listed on your public sermons page.',
        records: sermons,
        fields: fields([
            ['title', 'Sermon title', 'text', true],
            ['speaker', 'Speaker', 'text', true],
            ['date', 'Date', 'date', true],
            ['category', 'Category'],
            ['description', 'Description', 'textarea'],
            ['youtubeId', 'YouTube video ID'],
            ['featured', 'Feature on website', 'checkbox']
        ]),
        columns: ['title', 'speaker', 'date', 'category', 'featured']
    },
    gallery: {
        title: 'Gallery',
        singular: 'Image',
        description: 'Manage the image inventory for the church gallery. Use a public image URL or a path under /images.',
        records: galleryItems,
        fields: fields([
            ['title', 'Image title', 'text', true],
            ['category', 'Category'],
            ['image', 'Image URL or path', 'text', true],
            ['caption', 'Caption', 'textarea']
        ]),
        columns: ['title', 'category', 'image', 'caption']
    },
    contacts: {
        title: 'Church Contacts',
        singular: 'Contact',
        description: 'Update the parish contact information for your website.',
        records: [parishContact],
        fields: fields([
            ['phone', 'Church phone', 'tel', true],
            ['email', 'Church email', 'email', true],
            ['officeHours', 'Office hours', 'text', true]
        ]),
        columns: ['phone', 'email', 'officeHours'],
        canCreate: false,
        canDelete: false
    },
    settings: {
        title: 'Website Settings',
        singular: 'Setting',
        description: 'Manage your church identity, location and service times.',
        records: [settings],
        fields: fields([
            ['churchName', 'Church name', 'text', true],
            ['tagline', 'Tagline', 'text', true],
            ['address', 'Church address', 'text', true],
            ['sundayEnglish', 'English service time', 'text', true],
            ['sundayKiswahili', 'Kiswahili service time', 'text', true]
        ]),
        columns: ['churchName', 'tagline', 'address', 'sundayEnglish', 'sundayKiswahili'],
        canCreate: false,
        canDelete: false
    }
}

function renderCollection(res, section, editId = null, status = 200, notice = null) {
    const collection = collections[section]
    if (!collection) return res.status(404).send('Admin page not found')
    const record = editId === null
        ? null
        : collection.records.find((item) => String(item.id ?? 'parish') === String(editId))
    if (editId !== null && !record) return res.status(404).send('Record not found')

    return res.status(status).render('admin/manage', {
        section,
        collection,
        record,
        activeSection: section,
        message: status >= 400 ? 'Please complete all required fields and try again.' : null,
        notice
    })
}

function normalizeRecord(body, collection, existing = {}) {
    const record = { ...existing }
    for (const field of collection.fields) {
        if (field.type === 'checkbox') {
            record[field.key] = body[field.key] === 'true'
            continue
        }
        const value = typeof body[field.key] === 'string' ? body[field.key].trim() : ''
        if (field.required && !value) return null
        if (field.options && value && !field.options.includes(value)) return null
        if (field.type === 'number' && value) {
            const number = Number(value)
            if (!Number.isFinite(number)) return null
            record[field.key] = number
        } else {
            record[field.key] = value
        }
    }
    return record
}

function makeRecord(section, record, records) {
    const newId = Math.max(0, ...records.map((item) => Number(item.id) || 0)) + 1
    if (section === 'leadership') return { ...record, id: newId, order: newId }
    if (section === 'schedules' || section === 'sermons' || section === 'gallery') return { ...record, id: newId }
    const baseSlug = (section === 'ministries' ? record.name : record.title)
        .toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    const rootSlug = baseSlug || `${section}-${records.length + 1}`
    let slug = rootSlug
    let suffix = 2
    while (records.some((item) => item.id === slug)) slug = `${rootSlug}-${suffix++}`
    if (section === 'ministries') {
        return { ...record, id: slug, badgeClass: 'bg-ack-purple/10 text-ack-purple', activities: [], membership: '', schedule: [], payments: [], leadership: [] }
    }
    if (section === 'fellowships') {
        return { ...record, id: slug, tag: 'Fellowship', badgeClass: 'bg-ack-purple/10 text-ack-purple', activities: [], membership: '', schedule: [], payments: [], leadership: [] }
    }
    return record
}

router.get('/dashboard', (req, res) => {
    res.render('admin/dashboard', {
        activeSection: 'dashboard',
        stats: {
            leaders: leadership.length,
            schedules: schedules.length,
            sermons: sermons.length,
            gallery: galleryItems.length
        },
        schedules: schedules.filter((item) => item.is_active)
    })
})

router.get('/login', (req, res) => res.render('admin/login'))

router.get('/leadership', (req, res) => {
    res.render('admin/leadership', {
        leaders: [...leadership].sort((a, b) => a.order - b.order),
        activeSection: 'leadership',
        notice: req.query.saved ? 'Changes saved for this preview.' : req.query.deleted ? 'Leader removed from this preview.' : null
    })
})

router.get('/schedules', (req, res) => {
    const notice = req.query.saved ? 'Changes saved for this preview.' : req.query.deleted ? 'Record removed from this preview.' : null
    return renderCollection(res, 'schedules', null, 200, notice)
})

router.get('/:section', (req, res) => {
    const notice = req.query.saved ? 'Changes saved for this preview.' : req.query.deleted ? 'Record removed from this preview.' : null
    return renderCollection(res, req.params.section, null, 200, notice)
})

router.get('/:section/:id/edit', (req, res) => renderCollection(res, req.params.section, req.params.id))

router.post('/:section', (req, res) => {
    const { section } = req.params
    const collection = collections[section]
    if (!collection || collection.canCreate === false) return res.status(404).send('This admin action is not available')
    const record = normalizeRecord(req.body, collection)
    if (!record) return renderCollection(res, section, null, 400)
    collection.records.push(makeRecord(section, record, collection.records))
    return res.redirect(`/admin/${section}?saved=1`)
})

router.post('/:section/:id', (req, res) => {
    const { section, id } = req.params
    const collection = collections[section]
    if (!collection) return res.status(404).send('Admin page not found')
    const index = collection.records.findIndex((item) => String(item.id ?? 'parish') === id)
    if (index < 0) return res.status(404).send('Record not found')
    const updated = normalizeRecord(req.body, collection, collection.records[index])
    if (!updated) return renderCollection(res, section, id, 400)
    Object.assign(collection.records[index], updated)
    return res.redirect(`/admin/${section}?saved=1`)
})

router.post('/:section/:id/delete', (req, res) => {
    const collection = collections[req.params.section]
    if (!collection || collection.canDelete === false) return res.status(404).send('This admin action is not available')
    const index = collection.records.findIndex((item) => String(item.id) === req.params.id)
    if (index < 0) return res.status(404).send('Record not found')
    collection.records.splice(index, 1)
    return res.redirect(`/admin/${req.params.section}?deleted=1`)
})

export default router
