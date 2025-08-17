const localToken =
    'eyJhbGciOiJSUzI1NiJ9.eyJzdWIiOiI3MjUzNDc3NTUzNDcyMTYwOTYiLCJwbGF5ZXJVaWQiOiI3MjUzNDc3NTUzNDcyMTYwOTYiLCJwbGF5ZXJJZCI6MTQ1OTI3MzA2MDM1MywicG9ydGFsQ29kZUlkIjo2NDYsIm5hdGl2ZVN5c3RlbVVpZCI6IjU5NzA2MDgyMDE3Mzk1NDM1NyIsIm5hdGl2ZVN5c3RlbVNraW5VaWQiOiI1OTcwNjA4MjAxNzM5NTQzNTgiLCJwb3J0YWxVaWQiOiI1OTcwNjA4MjAxNzM5NTQzNTkiLCJwb3J0YWxDb2RlVWlkIjoiNTk3MDYwODIwMjkyNTUyMzc0IiwibmF0aXZlU3lzdGVtUGxheWVySWQiOiIxNzUwNzczMTgwNTAyIiwic2VydmVyTmFtZSI6ImRlbW8tcG9kIiwiaWF0IjoxNzUwNzczMTgxLCJleHAiOjE3NTA3OTQ3ODF9.b5e0oqnt68fdOqDYJqWDR3G7H17mAV2Ra7PmE5PSWM8tQkoGpYYXeLintLBqWGAWGnuChyLCagZsoxJ-ujtqYPLip5ZWDtVytT3B8vfHZDaNlWBIbtY2CqAAGqgKsiAboR2NQXigSl-t2MyF273K1Z-podmsHFip8jY0e8GIaV6EbtQbBFhMHKKP10HvBBtjsRE7cvpwSmZzS1q3TfXONwHKt6NY4zKIlUWCcmYER1eWn8xMTxE6L3dPGlQ6Zzmoc3APmmx4W8wWFp35JYAoQG-cAdf0qkjHhPSmHJDUZSoF3UK9g1w0-PVaX9-O5cQPWsWSqs5k_BwH4y503lb4Lg'

const { search } = window.location
const searchParams = Object.fromEntries(new URLSearchParams(search))

const pageParams = {
    gin: +searchParams.gin,
    lang: (searchParams.lang ?? 'en').replace(/-\w+/, (e) => e.toUpperCase()), // i18next supports only pt-BR format
    token: searchParams.token ?? localToken,
    portalUid: searchParams.portalUid ?? '',
    spinIndex: +(searchParams.spinIndex ?? '-1'),
    cascadeIndex: +(searchParams.cascadeIndex ?? '-1'),
    currency: searchParams.currency ?? '',
    hideCents: searchParams.hideCents === 'true',
    design: searchParams.design ?? 'base',
    cloudflareEnabled: searchParams.cloudflareEnabled === 'true',
    relayTouchEvents: searchParams.relayTouchEvents === 'true',
    isGamePreview: searchParams.preview === 'true',
    playerUid: searchParams.playerUid,
}

export default pageParams
