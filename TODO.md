# Task list

## Now

## Next

## Later

## Needs Christoffer or the customer
- [ ] Repo transfer to AnnaHoglund12, overdue. On 2026-10-30 we promised Anna to move the repo on 30 November and to remove our access to the Cloudflare account (Fastmail thread AaVGpVnQtqIR). The repo was still at orangeelefant on 2026-12-21. Anna was asked by email on 2026-12-21 if the move is still wanted; wait for the reply. If yes: `gh api repos/orangeelefant/mellanrum/transfer -f new_owner=AnnaHoglund12`, change `repo` in `public/admin/config.yml`, then test one CMS save and one deploy before the Cloudflare access goes. Needs a yes. Owner: Christoffer, then Anna.
- [ ] Live form test: one real submission, which sends an email to Anna. Tell Anna first. Needs a yes. Owner: Christoffer.
- [ ] Google business profile: is it verified? A video meeting was held on 2026-11-26 and the result is not recorded. Owner: Anna.
- [ ] VAT: is the firm registered for VAT? Some prices on the site say "exkl. moms". Owner: Anna.

## Known facts
- The site has the answers on area (Stockholm/Östermalm and digital), method (KBT and PDT) and couples (Parterapi).
- Anna runs a sole proprietorship, so the organisation number is a personal identity number. Do not publish it without a new, explicit yes.
- Anna can add a booking link at `/admin` (field `booking.url`). Nothing to build.
