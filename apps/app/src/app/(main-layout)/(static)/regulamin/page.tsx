import { StaticPageContainer } from "../../../../components/StaticPageContainer";
import { createMetadata } from "../../../../lib/metadata";

export const metadata = createMetadata({
	title: "Regulamin",
	description:
		"Niniejszy Regulamin określa zasady korzystania z serwisu DevFAQ.pl dla użytkowników indywidualnych",
});

export default function RegulaminPage() {
	return (
		<StaticPageContainer>
			<h1>Regulamin DevFAQ.pl</h1>
			<h2>Wersja z&nbsp;dnia 3.&nbsp;czerwca 2020&nbsp;r.</h2>
			<ol>
				<li>
					Postanowienia ogólne
					<ol>
						<li>
							Niniejszy Regulamin (zwany dalej „Regulaminem”) określa zasady korzystania z serwisu
							devfaq.pl (zwanego dalej: „Serwisem”) dla użytkowników indywidualnych (zwanych dalej
							„Użytkownikami”).
						</li>
						<li>
							Administratorem Serwisu jest Michał Miszczyszyn prowadzący działalność gospodarczą pod
							firmą „Type of Web - Michał Miszczyszyn”, zarejestrowaną w&nbsp;Centralnej Ewidencji
							i&nbsp;Informacji o&nbsp;Działalności Gospodarczej pod adresem ul. Stolema 6H/2,
							80-175 Gdańsk, NIP: 6040080451 (zwany dalej: „Usługodawcą”). Adres do korespondencji:
							ul. Stolema 6H/2, 80-175 Gdańsk; adres e-mail: hi@typeofweb.com.
						</li>
					</ol>
				</li>
				<li>
					Zasady korzystania z&nbsp;Serwisu
					<ol>
						<li>
							Serwis służy do udostępniania pytań rekrutacyjnych dodawanych przez Użytkowników.
							Usługodawca świadczy usługę polegającą na udostępnianiu infrastruktury
							teleinformatycznej celem dodawania, przechowywania i&nbsp;udostępniania pytań
							dodawanych przez Użytkowników.
						</li>
						<li>
							Korzystanie z&nbsp;Serwisu jest bezpłatne i&nbsp;nie wymaga logowania Użytkownika.
						</li>
						<li>
							Korzystanie z&nbsp;Serwisu wymaga przeglądarki internetowej z&nbsp;włączoną obsługą
							języka JavaScript. Usługodawca zastrzega sobie prawo do wspierania tylko wybranych,
							najpopularniejszych przeglądarek internetowych.
						</li>
						<li>
							Każde pytanie dodawane do Serwisu, przed opublikowaniem podlega weryfikacji przez
							Usługodawcę i&nbsp;może zostać zmodyfikowane lub usunięte. Okres od dodania pytania,
							do jego opublikowania w&nbsp;Serwisie, może trwać kilka dni.
						</li>
						<li>
							Dodając treść do Serwisu, Użytkownik:
							<ol>
								<li>ma obowiązek przestrzegania zasad kultury osobistej i&nbsp;netykiety;</li>
								<li>
									ma obowiązek poprawnego formatowania tekstu z&nbsp;wykorzystaniem technologii
									Markdown w&nbsp;standardzie CommonMark, a&nbsp;także do przestrzegania zasad
									ortografii i&nbsp;gramatyki języka polskiego;
								</li>
								<li>
									oświadcza, że przysługują mu prawa do publikacji dodawanych treści i&nbsp;wyraża
									zgodę na ich wykorzystanie przez Usługodawcę w&nbsp;Serwisie, a&nbsp;także poza
									nim, nie wyłączając celów komercyjnych;
								</li>
								<li>
									ponosi pełną odpowiedzialność związaną z&nbsp;ewentualnym naruszeniem Regulaminu i
									przepisów prawa, a&nbsp;w tym dóbr osobistych, praw własności intelektualnej, umów
									o&nbsp;zachowaniu poufności i&nbsp;innych;
								</li>
								<li>
									wyraża zgodę na modyfikowanie, moderowanie oraz odmowę publikacji treści przez
									Usługodawcę, w&nbsp;celu utrzymania wysokiej jakości treści publikowanych w
									Serwisie.
								</li>
							</ol>
						</li>
						<li>
							Użytkownik nie może:
							<ol>
								<li>
									wykorzystywać Serwisu, ani treści w&nbsp;nim zamieszczonych, do działalności
									komercyjnej. Pod pojęciem działalności komercyjnej rozumie się jakąkolwiek
									działalność marketingową, promocyjną lub wspomagającą te działania, na przykład
									umieszczanie reklam w&nbsp;treściach dodawanych do Serwisu, lub dowolne inne
									sposoby czerpania korzyści majątkowej z&nbsp;Serwisu;
								</li>
								<li>
									dodawać do Serwisu treści o&nbsp;charakterze erotycznym, zawierających wulgaryzmy
									lub z&nbsp;innych względów nieodpowiednich dla osób poniżej 18. roku życia;
								</li>
								<li>
									dodawać do Serwisu treści nawołujących do nienawiści na tle etnicznym, rasowym,
									religijnym lub jakimkolwiek innym oraz propagujących faszyzm, nazizm, komunizm
									oraz inne zbrodnicze ideologie;
								</li>
								<li>w nadmierny sposób obciążać serwera, na którym znajduje się Serwis;</li>
								<li>
									dodawać do Serwisu treści zawierających jakiekolwiek dane osobowe lub oznaczenia
									umożliwiające identyfikację konkretnych podmiotów.
								</li>
							</ol>
						</li>
						<li>
							Usługodawca ma prawo do usuwania treści z&nbsp;Serwisu bez podania przyczyny, a&nbsp;w
							szczególności w&nbsp;przypadku powzięcia wiarygodnej informacji o&nbsp;naruszeniu
							prawa lub Regulaminu.
						</li>
						<li>
							Jeśli zdaniem Użytkownika opublikowana w&nbsp;Serwisie treść narusza prawo, Regulamin
							lub zasady współżycia społecznego, Użytkownik może powiadomić Usługodawcę za
							pośrednictwem poczty elektronicznej na adres e-mail: abuse@devfaq.pl.
						</li>
					</ol>
				</li>
				<li>
					Logowanie Użytkownika
					<ol>
						<li>
							Użytkownik ma możliwość zalogowania się w&nbsp;Serwisie za pośrednictwem GitHub.
						</li>
						<li>Logowanie jest bezpłatne.</li>
						<li>
							Zalogowany Użytkownik ma możliwość korzystania z&nbsp;następujących dodatkowych
							funkcji Serwisu:{" "}
							<ol>
								<li>głosowanie na poszczególne pytania opublikowane w&nbsp;Serwisie.</li>
							</ol>
						</li>
					</ol>
				</li>
				<li>
					Odpowiedzialność i&nbsp;sankcje
					<ol>
						<li>
							Użytkownik zobowiązuje się, że w&nbsp;momencie wystąpienia przez osoby trzecie z
							roszczeniami w&nbsp;stosunku do Usługodawcy z&nbsp;tytułu naruszenia jakichkolwiek
							praw tych osób trzecich przez treści zamieszczone przez Użytkownika, Użytkownik ten
							wstąpi do sprawy w&nbsp;miejsce Usługodawcy oraz przejmie na siebie w&nbsp;całości
							koszty ewentualnego postępowania sądowego, zasądzonych odszkodowań oraz inne.
						</li>
						<li>
							Naruszenie Regulaminu przez Użytkownika może skutkować zablokowaniem mu dostępu do
							Serwisu, a&nbsp;w przypadku gdy naruszone zostały przepisy prawa, również
							zawiadomieniem odpowiednich organów lub skierowaniem sprawy do sądu.
						</li>
						<li>
							Przez naruszenie Regulaminu rozumie się także namawianie innych osób do jego
							naruszenia, a&nbsp;także ułatwianie jego obchodzenia, jak również czerpanie korzyści
							majątkowych z&nbsp;tych czynności.
						</li>
					</ol>
				</li>
				<li>
					Wyłączenie odpowiedzialności i&nbsp;zastrzeżenia
					<ol>
						<li>
							W&nbsp;najszerszym zakresie dopuszczalnym przez prawo, wyłączona zostaje
							odpowiedzialność Usługodawcy za:{" "}
							<ol>
								<li>
									szkody wynikające ze sposobu w&nbsp;jaki Użytkownicy korzystają z&nbsp;Serwisu,
									niewłaściwego działania Serwisu, braku dostępu do Serwisu, jak również szkody
									powstałe w&nbsp;wyniku działania siły wyższej;
								</li>
								<li>jakiekolwiek treści zamieszczone w&nbsp;Serwisie przez Użytkowników.</li>
							</ol>
						</li>
						<li>
							W&nbsp;najszerszym dopuszczalnym zakresie, Usługodawca ma prawo do:
							<ol>
								<li>zmiany parametrów oraz sposobu działania Serwisu;</li>
								<li>wyłączania Serwisu bez wcześniejszego powiadomienia Użytkowników;</li>
								<li>usuwania opublikowanych treści;</li>
								<li>całkowitego zaprzestania świadczenia usług;</li>
								<li>
									przeniesienia wszelkich praw i&nbsp;obowiązków związanych ze świadczeniem usług
									drogą elektroniczną w&nbsp;Serwisie na inny podmiot.
								</li>
							</ol>
						</li>
					</ol>
				</li>
				<li>
					Informacje o&nbsp;zagrożeniach
					<ol>
						<li>
							Podstawowym zagrożeniem każdego użytkownika Internetu, w&nbsp;tym osób korzystających
							z usług świadczonych drogą elektroniczną, jest możliwość zainfekowania systemu
							teleinformatycznego przez złośliwe oprogramowanie tworzone głównie w&nbsp;celu
							wyrządzania szkód, takie jak wirusy, robaki, czy konie trojańskie. Aby uniknąć
							zagrożeń z&nbsp;tym związanych, a&nbsp;w tym pojawiających się w&nbsp;momencie
							otwierania wiadomości e-mail, należy wyposażyć swoje urządzenia dostępowe
							w&nbsp;programy antywirusowe i&nbsp;pamiętać o&nbsp;ich bieżącej aktualizacji do
							najnowszych wersji. Korzystanie z&nbsp;usług świadczonych przez Internet wiąże się
							z&nbsp;możliwą działalnością hackerów, zmierzających do włamania się zarówno do
							Serwisu (np. ataki na witrynę lub serwer), jak i&nbsp;do systemu Użytkownika. Warto
							pamiętać, że mimo stosowania przez Usługodawcę różnorodnych, nowoczesnych technologii
							obronnych, nie istnieje w 100% skuteczne zabezpieczenie przed opisanymi wyżej
							niepożądanymi działaniami. Więcej na temat stosowanych przez Usługodawcę zasad ochrony
							danych znaleźć można w Polityce prywatności.
						</li>
					</ol>
				</li>
				<li>
					Ochrona danych osobowych
					<ol>
						<li>
							Administratorem danych osobowych Użytkowników, jest Michał Miszczyszyn prowadzący
							działalność gospodarczą pod firmą „Type of Web - Michał Miszczyszyn”, zarejestrowaną
							w&nbsp;Centralnej Ewidencji i&nbsp;Informacji o&nbsp;Działalności Gospodarczej pod
							adresem ul. Stolema 6H/2, 80-175 Gdańsk, NIP: 6040080451 (zwany dalej
							„Administratorem”). Adres do korespondencji: ul. Stolema 6H/2, 80-175 Gdańsk; adres
							e-mail: hi@typeofweb.com
						</li>
						<li>
							Korzystanie z&nbsp;Serwisu wiąże się z&nbsp;przetwarzaniem danych osobowych
							Użytkowników w celu logowania Użytkownika - na podstawie art. 6 ust. 1 RODO, czyli
							zgody Użytkownika, przetwarzane są adres e-mail, imię i&nbsp;nazwisko oraz ewentualnie
							nazwa użytkownika.
						</li>
					</ol>
				</li>
			</ol>
		</StaticPageContainer>
	);
}
