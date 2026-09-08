import { Component, inject, input, output } from '@angular/core';
import { Footer } from '../../shared/footer/footer';
import { Router } from '@angular/router';

@Component({
  selector: 'app-movie-review-screen',
  imports: [Footer],
  templateUrl: './movie-review-screen.html',
  styleUrl: './movie-review-screen.scss',
})
export class MovieReviewScreen {
  private router = inject(Router);
  backSelected = output();

  onBackSelected() {
    // this.backSelected.emit();
    this.router.navigate(['movies']);
  }

  review: string =
    'The End of Oak Street centres on the Platts, an American family in 1982 Michigan whose near-idyllic suburban lifestyle is abruptly upended when a cosmic event transplants their entire neighbourhood into a prehistoric age. While initially consumed by the daily rat race and anxieties about the future, their priorities shift overnight as survival becomes their sole focus. Contending with a complete grid collapse and predatory dinosaurs infiltrating the streets, the situation escalates as the family of four realise the gravity of their predicament and fight to survive hour by hour.\n' +
    '\n' +
    '        The End of Oak Street is a film from writer-director David Robert Mitchell, best known for the break out horror, It Follows. A fascinating time travel concept, it carries an unmistakable Steven Spielberg vibration. Produced by J.J. Abrams – an openly Spielberg-influenced filmmaker and the director behind Super 8 – the film draws clear thematic parallels to both Super 8 and Jurassic Park, operating as a hybrid of the two with the same visual effects company.\n' +
    '\n' +
    '        Beyond the blockbuster homage, there is also a palpable Richard Linklater quality to the opening act. Evoking films like Boyhood and Everybody Wants Some!!, Mitchell takes time to immerse the audience in the analogue zeitgeist of an era before screens and constant connectivity, when families spent their time outdoors and genuinely engaged with one another. Beneath the surface, the story explores the vulnerabilities of the traditional nuclear family, echoing the isolation of recent pandemic years as external threats force residents back into their homes to live in fear.\n' +
    '\n' +
    '        While the juxtaposition of suburban domesticity with roaming prehistoric creatures creates a vivid contrast tailor-made for the big screen, the dramatic weight rests firmly on Ewan McGregor and Anne Hathaway. Bringing a sense of urgency and reality to this hostile scenario, both actors demonstrate great versatility, keeping the emotional stakes grounded even as the plot stretches into action-adventure territory.\n' +
    '\n' +
    '        the end of oak street movie\n' +
    '\n' +
    '        “I don’t think we’re in Michigan anymore.”\n' +
    '\n' +
    '        McGregor is somewhat underutilised in a mild-mannered “nice guy” role that borders on forgettable. The film truly belongs to Hathaway, who plays a devoted mother navigating an imperfect marriage and private desires to escape her domestic routine. Having channelled those frustrations into an unfinished novel, the prehistoric anomaly forces her into deep reflection, bringing the value of her family into sharp focus.\n' +
    '\n' +
    '        Visually, the film offers plenty of spectacle as suburban gardens and homes become predatory hunting grounds. The action is remarkably tense and does not shy away from violence, creating a visceral IMAX experience that isn’t suitable for dino-lovin’ children. However, the film is frequently held back by tonal inconsistency. An awkward undercurrent of comedy undercuts the tension, beginning with a Pleasantville-style sitcom veneer and an artificial, SimCity-like detachment that clashes with the grittier survival beats.\n' +
    '\n' +
    '        Quirky moments involving neighbourhood cats and mating dinosaurs feel distinctly out of step with the darker horror elements, while the surprisingly stealthy dinosaurs routinely sneak up on distracted characters to trigger flat-out panic. Furthermore, the CGI is serviceable rather than brilliant; a more restrained approach – balancing what is shown against what is left to the imagination – would have heightened the overall atmosphere.\n' +
    '\n' +
    '        While rarely truly terrifying, The End of Oak Street leans comfortably into its popcorn-blockbuster ambitions, zigzagging between survival thriller and family comedy-drama to keep things entertaining, even if off-key. Unpredictable twists help maintain engagement, though certain moments could have used more contextual logic regarding how people would genuinely react.\n' +
    '\n' +
    '        Ultimately, the film embraces its graphic-novel aesthetic and comic-book sensibility. Guided by Hathaway’s solid performance, it delivers an entertaining cinema trip that echoes the spirit of Jurassic Park and Super 8, even if you remember it more for its eccentricities than its polish.</p>\n' +
    '    ';
}
