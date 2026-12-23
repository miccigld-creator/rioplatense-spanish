# Rulo — Character Bible

**Status:** Canonical character-specific production reference  
**Version:** 1.0  
**Updated:** 2026-12-22  
**Applies to:** Rulo in story scenes, illustrations, character poses, expressions, promotional art and future generated course content.

This document defines Rulo's visual identity and the constraints that keep the character recognizable across generated or commissioned artwork. It supplements `docs/art-direction/WORLD_BIBLE.md`; it does not independently establish new story lore.

## 1. Source of truth and reference priority

Use these assets in this order:

1. **Master character sheet:** `reference/Rulo.png`. This is the primary visual reference and should be supplied as an image reference whenever Rulo is generated or redrawn.
2. **Review derivative:** `reference/Rulo-preview.jpg`. This is a compressed, smaller copy for quick viewing and documentation. It is not a replacement for the PNG master when the original is available.
3. **World-level art direction:** `../../visual-style-board.jpeg`. Use this for the wider project's atmosphere, environment rendering, lighting and graphic language. It does not override the dedicated Rulo sheet for Rulo's anatomy, silhouette or colors.

The dedicated Rulo sheet supersedes any conflicting Rulo sketch or earlier interpretation on the general visual-style board. It does not supersede the board's direction for locations, architecture, lighting or the other characters.

The sheet is a turnaround-style reference with front, three-quarter, profile and rear views plus a facial close-up. Use all views to preserve the same character when changing camera angle.

## 2. Canonical visual specification

### Silhouette and anatomy

- Rulo is a small, upright **bipedal** fantasy creature.
- Rulo stands on two legs and has two arms. Do not depict Rulo as a quadruped.
- The head is large relative to the narrow torso. The neck and limbs are slim, and the feet are broader than the lower legs.
- Two very large, upright, pointed ears are a defining part of the silhouette.
- A long, thick, fluffy tail extends from behind the body and tapers toward a warm orange tip. It is visible in the side and rear views.
- Rulo is visibly much smaller than the human characters. Preserve that relative scale when sharing a frame with Nico, Inés or the explorer.
- Keep the design soft and approachable. Do not assign an exact height, age or biological species from the image.

### Face and expression

- The eyes are very large, glossy and **amber/golden-brown**, with dark pupils. Green, blue or violet eyes are not part of this reference.
- The face has a pale cream/ivory mask, muzzle and cheek area against the darker teal head fur.
- The nose and mouth are small and understated.
- The brow and upper-eye fur help communicate expression. Preserve the broad, open-eyed facial identity rather than narrowing the eyes into a different character.
- The expression can change, but the eye color, facial markings and basic eye-to-muzzle proportions must remain stable.

### Fur and color placement

- **Primary coat:** muted blue-teal / sea-teal fur over the crown, outer head, ears' exterior, back, arms, legs and tail.
- **Light markings:** warm cream / ivory on the central face, muzzle, throat, chest and abdomen.
- **Warm accents:** orange to copper on the inner ears, the tips of the crown tuft and the tail tip.
- Keep these colors in the same locations. Do not move the orange accents onto the body or replace the cream markings with a different pattern.
- The fur is soft, dense and visibly textured. It should read as fur, not scales, feathers, smooth plastic or a short-haired domestic animal coat.

Color descriptions are relational visual guidance, not sampled production color codes. When accurate color matching matters, sample from the master PNG rather than inventing HEX values from this text.

### Rendering

The character sheet uses a polished, soft 3D-animated character treatment: rounded forms, fine fur detail, expressive eyes and soft studio lighting. In story scenes, retain Rulo's model identity while adapting the lighting and environment to the wider painterly, cinematic art direction in the world bible. Do not copy the neutral turnaround background into every scene.

## 3. Non-negotiable identity anchors

Every depiction of Rulo must preserve:

1. Upright bipedal anatomy: two arms and two legs.
2. Large head and two oversized pointed ears.
3. Muted teal-blue outer fur.
4. Cream/ivory face, muzzle, throat, chest and abdomen.
5. Large amber/golden-brown eyes.
6. Orange/copper inner ears and orange-tipped crown tuft.
7. Long, fluffy tail with an orange tip.
8. Soft, dense fur and a small scale relative to human companions.

Do not redesign, recolor, simplify away or omit these anchors for convenience. A change to any anchor requires an explicit design decision and an updated master reference.

## 4. Behaviour and narrative boundary

Rulo is a mysterious, curious creature and a recurring companion in the Reverso adventure layer.

- Rulo notices details, reacts to concealed clues and can draw the explorer's attention to something that might otherwise be overlooked.
- Use gaze, head angle, ear position, posture and tail movement to communicate curiosity, uncertainty or caution.
- Rulo should contribute to discovery without taking the explorer's role or solving every mystery.
- **Do not write spoken dialogue for Rulo.** Whether Rulo can speak human language is not established.
- Do not infer species, origin, age, gender, family, powers or a personal history from the image. Those remain open until deliberately approved and recorded in the world bible.

## 5. Generation instructions

Whenever an image includes Rulo:

1. Attach `reference/Rulo.png` as the character reference. Do not rely on a text-only description when the image reference is available.
2. Use the world-level style board separately for the scene's environment, lighting and overall rendering direction.
3. Specify the requested pose, camera angle, expression, action and relative scale. Do not ask the image model to redesign the character.
4. Keep signage and Spanish lettering out of generated images unless specifically required. Add approved text manually after generation.
5. Review the result against the identity anchors before accepting it into the project.

### Reusable character prompt

> Use the supplied Rulo character sheet as a strict identity reference. Preserve the same small upright bipedal anatomy, large head, two oversized pointed ears, muted teal-blue outer fur, cream/ivory face and underside, large amber-golden-brown eyes, orange/copper inner ears, orange-tipped crown tuft, and long fluffy tail with an orange tip. Keep Rulo visibly smaller than the human characters. Match the requested pose and expression without changing the character's anatomy, proportions, markings, colors or species. Do not make Rulo quadrupedal; do not add wings, horns, clothing or accessories unless the brief explicitly requires an approved item. Use the separate world art-direction reference for the scene, not as permission to redesign Rulo.

### Negative constraints

Unless a future approved design update says otherwise, reject images where Rulo has:

- Four-legged or animal-like quadrupedal anatomy.
- Green, blue or violet eyes.
- Pink/violet inner ears replacing the orange/copper inner ears.
- Missing cream facial or chest markings.
- Missing, short, smooth or differently colored tail.
- Missing orange accents on the crown tuft or tail tip.
- Horns, wings, scales, mechanical parts, clothing or accessories not specified by the scene brief.
- A radically different head-to-body ratio, ear shape or overall silhouette.

## 6. Review checklist

Before accepting a Rulo image, confirm:

- Is Rulo upright and bipedal, with two arms and two legs?
- Are the large head and oversized pointed ears preserved?
- Are the outer fur and light markings in the correct color regions?
- Are the eyes amber/golden-brown?
- Are the orange/copper inner ears, crown tuft and tail tip present?
- Is the long fluffy tail attached and shaped consistently?
- Is Rulo still smaller than human companions?
- Does the pose or expression communicate the scene without changing the model?
- Does the scene follow the world bible and avoid inventing unapproved lore?

If any identity anchor fails, regenerate or correct the image before treating it as approved canon.

## 7. Deliberate change management

- Keep `Rulo.png` as the master reference. Replace it only after an explicit visual redesign decision.
- Regenerate `Rulo-preview.jpg` from the approved PNG whenever the master changes.
- Update this character bible and the Rulo entry in `WORLD_BIBLE.md` in the same change when a canonical visual rule changes.
- Record significant redesigns and the reason for them in the project's normal Git history. Do not let image-generation drift silently redefine Rulo.
