import assert from 'node:assert/strict'
import { navigate } from './live-navigation.mjs'

// These are public pages. The check never signs in or redeems an offer.
export async function checkOfferExamples(page, base) {
  const open = async (id, example = true) => {
    await navigate(page, base + '/?b=' + id + (example ? '&offers=example' : ''))
    await page.locator('.brand-hero').first().waitFor({ timeout: 45000 })
    return page.locator('.brand-offers')
  }
  const checkExample = async block => {
    assert.equal(await block.locator('.brand-offer').count(), 2)
    assert.match(await block.locator('.brand-offer-mock').innerText(), /Example only.*can’t be redeemed/)
    assert.equal(await block.locator('button, a').count(), 0)
    assert.equal(await block.locator('.ribbon').count(), 1)
  }

  const sample = await open('b_wagyufactoryoakland')
  await checkExample(sample)
  assert.match(await sample.innerText(), /25%[\s\S]*10%/)
  assert.equal(await (await open('b_wagyufactoryoakland', false)).count(), 0)

  // Never replace approved terms or show a business offer on a creator or free page.
  const agreed = await open('b_downtownbbq')
  assert.match(await agreed.innerText(), /Free soft serve/)
  assert.equal(await agreed.locator('.brand-offer-mock').count(), 0)
  for (const id of ['b_foodiejetsetjanine', 'b_streetsocial']) {
    assert.equal(await (await open(id)).count(), 0, id)
  }

  // The custom mockup must win even when a prospect still has an old preview URL.
  for (const example of [true, false]) {
    const chars = await open('b_charshotdogs', example)
    await checkExample(chars)
    const text = await chars.innerText()
    assert.match(text, /Char’s Hot Dogs × @eatwithsie/)
    assert.match(text, /20% off a meal of \$30 or more/)
    assert.match(text, /First visit only/)
    assert.match(text, /Biggies Pass offer[\s\S]*small fountain drink with your meal/)
    assert.match(text, /Every visit/)
  }
}
